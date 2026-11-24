<?php

return [

    /*
    |--------------------------------------------------------------------------
    | SMTP SETTINGS
    |--------------------------------------------------------------------------
    |
    | provider: yandex или hosting
    | encryption: ssl или tls
    |
    */

    'smtp' => [
        'provider' => 'yandex',

        // SMTP server
        'host' => 'smtp.yandex.ru',
        'port' => 465,
        'encryption' => 'ssl',

        // SMTP authentication
        'username' => 'your-email@yandex.ru',
        'password' => 'YOUR_APP_PASSWORD',
    ],


    /*
    |--------------------------------------------------------------------------
    | EMAIL SETTINGS
    |--------------------------------------------------------------------------
    */

    'mail' => [

        // Sender
        'from_email' => 'your-email@yandex.ru',
        'from_name' => 'Заявки с сайта',

        // Recipient
        'to_email' => 'admin@example.ru',
        'to_name' => 'Администратор',
    ],


    /*
    |--------------------------------------------------------------------------
    | PROJECT SETTINGS
    |--------------------------------------------------------------------------
    */

    'project' => [
        'name' => 'Название проекта',
        'site' => 'https://example.ru',
    ],

];
