import clsx from "clsx";
import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

const baseStyles =
  "inline-flex items-center justify-center rounded-lg font-semibold transition-colors px-5 py-3 text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand";

const variantStyles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "bg-brand-accent text-slate-900 hover:brightness-95",
  outline: "border-2 border-brand text-brand hover:bg-brand-light",
};

type Variant = keyof typeof variantStyles;

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={clsx(baseStyles, variantStyles[variant], className)} {...props} />;
}

export function LinkButton({
  variant = "primary",
  className,
  href,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; href: string }) {
  return (
    <Link href={href} className={clsx(baseStyles, variantStyles[variant], className)} {...props} />
  );
}
