import { tv } from 'tailwind-variants';

export const button = tv({
  base: [
    'inline-flex items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
    'transition-all outline-none focus-visible:ring-3',
    'disabled:pointer-events-none disabled:opacity-50',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'aria-invalid:border-error aria-invalid:focus-visible:ring-error/40',
  ],
  variants: {
    variant: {
      default:
        'bg-foreground text-background hover:bg-foreground/90 active:bg-foreground/90 focus-visible:ring-outline/50',
      primary:
        'bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/90 focus-visible:ring-primary/50',
      secondary:
        'bg-secondary text-secondary-foreground hover:bg-[var(--secondary)] active:bg-[var(--secondary)] focus-visible:ring-secondary/50',
      destructive:
        'bg-[var(--destructive)] text-destructive-foreground hover:bg-[var(--destructive)]/80 active:bg-[var(--destructive)]/80',

      defaultOutline:
        'bg-transparent text-foreground border border-foreground ' +
        'hover:bg-foreground hover:text-background ' +
        'active:bg-foreground active:text-background ' +
        'focus-visible:ring-outline/50',

      primaryOutline:
        'bg-transparent text-primary border border-primary ' +
        'hover:bg-primary hover:text-primary-foreground ' +
        'active:bg-primary active:text-primary-foreground ' +
        'focus-visible:ring-primary/50',

      secondaryOutline:
        'bg-transparent text-secondary border border-secondary ' +
        'hover:bg-secondary hover:text-secondary-foreground ' +
        'active:bg-secondary active:text-secondary-foreground ' +
        'focus-visible:ring-secondary/50',

      errorOutline:
        'bg-transparent text-[var(--destructive)] border border-error ' +
        'hover:bg-[var(--destructive)] hover:text-primary-foreground ' +
        'active:bg-[var(--destructive)] active:text-primary-foreground ' +
        'focus-visible:ring-error/50',
    },
    size: {
      sm: "h-9 px-4 text-sm has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
      md: "h-11 px-5 text-base has-[>svg]:px-4 [&_svg:not([class*='size-'])]:size-4.5",
      lg: "h-12 px-8 text-lg has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-5",
      'icon-sm': "size-9 [&_svg:not([class*='size-'])]:size-3.5",
      icon: "size-11 [&_svg:not([class*='size-'])]:size-4.5",
      'icon-lg': "size-12 [&_svg:not([class*='size-'])]:size-5",
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
});
