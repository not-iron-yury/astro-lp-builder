
<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// ============================================================
// 1. INITIALIZATION
// ============================================================

header('Content-Type: application/json; charset=utf-8');

function respond(int $status, array $data): void
{
    http_response_code($status);

    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );

    exit;
}


// Только POST-запросы
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, [
        'success' => false,
        'message' => 'Метод запроса не поддерживается.',
    ]);
}


// Ограничение размера запроса — 10 КБ
$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);

if ($contentLength > 10240) {
    respond(413, [
        'success' => false,
        'message' => 'Слишком большой запрос.',
    ]);
}


// ============================================================
// 2. PHPMailer
// ============================================================

require_once __DIR__ . '/phpmailer/src/Exception.php';
require_once __DIR__ . '/phpmailer/src/PHPMailer.php';
require_once __DIR__ . '/phpmailer/src/SMTP.php';


// ============================================================
// 3. CONFIGURATION
// ============================================================


// Поиск mail-config.php

/**
 * Как работает поиск:
 * 
 * Проверяемый путь	                  Где находится private
 * dirname(__DIR__, 2) . '/private/'	Выше public_html
 * dirname(__DIR__) . '/private/'	    Внутри public_html
 * 
 * Первый найденный доступный файл используется. Если оба файла существуют, будет использован первый. 
 * Поэтому не следует хранить две разные рабочие конфигурации одновременно.
 * 
 */
$possibleConfigPaths = [
    dirname(__DIR__, 2) . '/private/mail-config.php',
    dirname(__DIR__) . '/private/mail-config.php',
];

$configPath = null;

foreach ($possibleConfigPaths as $path) {
    if (is_file($path) && is_readable($path)) {
        $configPath = $path;
        break;
    }
}

if ($configPath === null) {
    error_log('Mail configuration file not found.');

    respond(500, [
        'success' => false,
        'message' => 'Ошибка конфигурации почтового сервиса.',
    ]);
}

try {
    $config = require $configPath;
} catch (Throwable $e) {
    error_log('Mail configuration loading failed: ' . $e->getMessage());

    respond(500, [
        'success' => false,
        'message' => 'Ошибка конфигурации почтового сервиса.',
    ]);
}

if (
    !is_array($config) ||
    !isset($config['smtp'], $config['mail'], $config['project'])
) {
    error_log('Invalid mail configuration structure.');

    respond(500, [
        'success' => false,
        'message' => 'Ошибка конфигурации почтового сервиса.',
    ]);
}


// ============================================================
// 4. PROJECT SETTINGS
// ============================================================
//
// АДАПТАЦИЯ ПОД ПРОЕКТ:
//
// Здесь задаются подписи дополнительных полей.
// Ключи должны совпадать с названиями в JSON.
//
// Например:
// data-productName => productName
// data-productPrice => productPrice
// data-productArticle => productArticle
//
// Неизвестные поля получат автоматически сформированную подпись.
//
// ВАЖНО!
// Имена ключей должны соответствовать атрибутам кнопок после преобразования в camelCase.
//
// |Атрибут кнопки	   |  Ключ в JSON  |
// |-------------------|---------------|
// |data-product-name	 |  productName  |
// |data-product-price |  productPrice |
// |data-service	     |  service      |
// |data-page-name	   |  pageName     |

$fieldLabels = [
    'name' => 'Имя',
    'phone' => 'Телефон',

    'pageName' => 'Страница',

    'productName' => 'Название товара',
    'productPrice' => 'Цена',
    'productArticle' => 'Артикул',

    // Добавляй сюда поля конкретного проекта.
    // 'service' => 'Услуга',
    // 'city' => 'Город',
    // 'area' => 'Площадь',
    // 'comment' => 'Комментарий',
];


// ============================================================
// 5. INPUT HELPERS
// ============================================================

function getStringLength(string $value): int
{
    return function_exists('mb_strlen')
        ? mb_strlen($value, 'UTF-8')
        : strlen($value);
}


function cleanFields(
    array $fields,
    int $maxFields = 30
): ?array {
    if (count($fields) > $maxFields) {
        return null;
    }

    $result = [];

    foreach ($fields as $key => $value) {

        if (
            !is_string($key) ||
            !preg_match('/^[a-zA-Z][a-zA-Z0-9_-]{0,49}$/', $key)
        ) {
            return null;
        }

        // Поддерживаем обычные значения и массивы checkbox.
        if (is_array($value)) {
            if (count($value) > 20) {
                return null;
            }

            $items = [];

            foreach ($value as $item) {
                if (!is_string($item) && !is_numeric($item)) {
                    return null;
                }

                $item = trim((string) $item);

                if (getStringLength($item) > 500) {
                    return null;
                }

                $items[] = $item;
            }

            $result[$key] = $items;

            continue;
        }

        if (!is_string($value) && !is_numeric($value) && !is_bool($value)) {
            return null;
        }

        $value = trim((string) $value);

        if (getStringLength($value) > 1000) {
            return null;
        }

        $result[$key] = $value;
    }

    return $result;
}


function getFieldLabel(string $key, array $labels): string
{
    if (isset($labels[$key])) {
        return $labels[$key];
    }

    // Автоматическое преобразование camelCase в читаемую подпись.
    $label = preg_replace('/([a-z])([A-Z])/', '$1 $2', $key);
    $label = str_replace(['_', '-'], ' ', $label);

    return ucfirst($label);
}


function escapeHtml(string $value): string
{
    return htmlspecialchars(
        $value,
        ENT_QUOTES | ENT_SUBSTITUTE,
        'UTF-8'
    );
}


function formatFieldValue($value): string
{
    if (is_array($value)) {
        return implode(', ', $value);
    }

    return (string) $value;
}


// ============================================================
// 6. READ JSON
// ============================================================

$rawInput = file_get_contents('php://input');

if ($rawInput === false || $rawInput === '') {
    respond(400, [
        'success' => false,
        'message' => 'Пустой запрос.',
    ]);
}

if (strlen($rawInput) > 10240) {
    respond(413, [
        'success' => false,
        'message' => 'Слишком большой запрос.',
    ]);
}

try {
    $request = json_decode(
        $rawInput,
        true,
        512,
        JSON_THROW_ON_ERROR
    );
} catch (\JsonException $e) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректный формат данных.',
    ]);
}

if (!is_array($request)) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректная структура запроса.',
    ]);
}


// ============================================================
// 7. VALIDATE REQUEST TYPE
// ============================================================

$type = $request['type'] ?? null;

if (!in_array($type, ['product', 'consultation'], true)) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректный тип заявки.',
    ]);
}


// ============================================================
// 8. VALIDATE FORM DATA
// ============================================================

$form = $request['form'] ?? null;

if (!is_array($form)) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректные данные формы.',
    ]);
}

$form = cleanFields($form, 20);

if ($form === null) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректные данные формы.',
    ]);
}


// Имя необязательно
$name = trim((string) ($form['name'] ?? ''));

if (getStringLength($name) > 100) {
    respond(400, [
        'success' => false,
        'message' => 'Слишком длинное имя.',
    ]);
}


// Телефон обязателен
$phone = (string) ($form['phone'] ?? '');

if (!preg_match('/^7[3-9]\d{9}$/', $phone)) {
    respond(400, [
        'success' => false,
        'message' => 'Проверьте номер телефона.',
    ]);
}


// ============================================================
// 9. VALIDATE ADDITIONAL DATA
// ============================================================

$data = $request['data'] ?? [];

if (!is_array($data)) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректные дополнительные данные.',
    ]);
}

$data = cleanFields($data);

if ($data === null) {
    respond(400, [
        'success' => false,
        'message' => 'Некорректные дополнительные данные.',
    ]);
}


// ============================================================
// 10. PREPARE EMAIL
// ============================================================

$projectName = (string) ($config['project']['name'] ?? 'Заявки с сайта');

$typeLabel = $type === 'product'
    ? 'Заявка на товар или услугу'
    : 'Консультация';

$subject = $projectName . ' — ' . $typeLabel;


// Формируем строки HTML-письма.
function buildFieldRows(array $fields, array $labels): string
{
    $html = '';

    foreach ($fields as $key => $value) {
        $label = escapeHtml(getFieldLabel($key, $labels));
        $value = escapeHtml(formatFieldValue($value));

        if ($value === '') {
            continue;
        }

        $html .= '
            <tr>
                <td style="padding:8px;border-bottom:1px solid #eee;color:#666;">
                    ' . $label . '
                </td>
                <td style="padding:8px;border-bottom:1px solid #eee;">
                    ' . nl2br($value) . '
                </td>
            </tr>
        ';
    }

    return $html;
}


$form['name'] = $name;
$form['phone'] = $phone;

$formRows = buildFieldRows($form, $fieldLabels);
$dataRows = buildFieldRows($data, $fieldLabels);

$projectNameHtml = escapeHtml($projectName);
$typeLabelHtml = escapeHtml($typeLabel);

$site = (string) ($config['project']['site'] ?? '');
$siteHtml = escapeHtml($site);


$htmlBody = '
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>' . $typeLabelHtml . '</title>
</head>
<body style="margin:0;padding:24px;background:#f5f5f5;font-family:Arial,sans-serif;color:#333;">

    <div style="max-width:650px;margin:0 auto;padding:24px;background:#fff;">

        <h2 style="margin-top:0;">' . $typeLabelHtml . '</h2>

        <p><strong>Проект:</strong> ' . $projectNameHtml . '</p>

        <table style="width:100%;border-collapse:collapse;">
            ' . $formRows . '
        </table>

        ' . ($dataRows !== '' ? '
            <h3 style="margin-top:28px;">Дополнительная информация</h3>

            <table style="width:100%;border-collapse:collapse;">
                ' . $dataRows . '
            </table>
        ' : '') . '

        ' . ($siteHtml !== '' ? '
            <p style="margin-top:24px;font-size:13px;color:#777;">
                Сайт: ' . $siteHtml . '
            </p>
        ' : '') . '

    </div>

</body>
</html>
';


// ============================================================
// 11. SEND EMAIL
// ============================================================

try {

    $smtp = $config['smtp'];
    $mailConfig = $config['mail'];

    $requiredConfig = [
        $smtp['host'] ?? null,
        $smtp['port'] ?? null,
        $smtp['encryption'] ?? null,
        $smtp['username'] ?? null,
        $smtp['password'] ?? null,
        $mailConfig['from_email'] ?? null,
        $mailConfig['to_email'] ?? null,
    ];

    foreach ($requiredConfig as $value) {
        if ($value === null || $value === '') {
            throw new \RuntimeException('Incomplete mail configuration.');
        }
    }

    if (
        !filter_var($mailConfig['from_email'], FILTER_VALIDATE_EMAIL) ||
        !filter_var($mailConfig['to_email'], FILTER_VALIDATE_EMAIL)
    ) {
        throw new \RuntimeException('Invalid email address in configuration.');
    }

    $mailer = new PHPMailer(true);

    $mailer->isSMTP();

    $mailer->Host = $smtp['host'];
    $mailer->SMTPAuth = true;
    $mailer->Username = $smtp['username'];
    $mailer->Password = $smtp['password'];
    $mailer->Port = (int) $smtp['port'];

    if ($smtp['encryption'] === 'ssl') {
        $mailer->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    } elseif ($smtp['encryption'] === 'tls') {
        $mailer->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    } else {
        throw new \RuntimeException('Unsupported SMTP encryption.');
    }

    $mailer->CharSet = 'UTF-8';
    $mailer->Timeout = 15;

    $mailer->setFrom(
        $mailConfig['from_email'],
        $mailConfig['from_name'] ?? 'Заявки с сайта'
    );

    $mailer->addAddress(
        $mailConfig['to_email'],
        $mailConfig['to_name'] ?? ''
    );

    $mailer->isHTML(true);
    $mailer->Subject = $subject;
    $mailer->Body = $htmlBody;

    $mailer->AltBody = strip_tags(
        str_replace(['<br>', '<br/>', '<br />', '</tr>'], "\n", $htmlBody)
    );

    $mailer->send();

    respond(200, [
        'success' => true,
        'message' => 'Заявка успешно отправлена.',
    ]);

} catch (Throwable $e) {

    error_log('Mail sending failed: ' . $e->getMessage());

    respond(500, [
        'success' => false,
        'message' => 'Не удалось отправить заявку. Попробуйте позже.',
    ]);
}
