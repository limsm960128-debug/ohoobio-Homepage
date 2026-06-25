import Link from 'next/link';
import { ComponentProps } from 'react';

type Variant = 'primary' | 'secondary';

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
};

type ButtonAsButton = {
  variant?: Variant;
  href?: undefined;
} & ComponentProps<'button'>;

type ButtonAsLink = {
  variant?: Variant;
  href: string;
} & Omit<ComponentProps<typeof Link>, 'href'>;

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = 'primary', className = '', ...rest } = props as
    | ButtonAsButton
    | ButtonAsLink;
  const classes = `${variantClass[variant]} ${className}`.trim();

  if ('href' in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {props.children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {props.children}
    </button>
  );
}
