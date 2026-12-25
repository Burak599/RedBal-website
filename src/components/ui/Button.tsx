import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "accent" | "ghost";
type ButtonSize = "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type NativeButtonProps = BaseProps & {
  href?: undefined;
  external?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
};

export type ButtonProps = LinkProps | NativeButtonProps;

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-full border-2 font-sans font-bold leading-none transition-[transform,box-shadow,background-color,color] duration-150 ease-out hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-ink bg-brand text-white shadow-sticker-sm hover:bg-brand-strong hover:shadow-sticker",
  secondary:
    "border-ink bg-paper text-ink shadow-sticker-sm hover:bg-sun hover:shadow-sticker",
  accent:
    "border-ink bg-sun text-ink shadow-sticker-sm hover:bg-sun-deep hover:shadow-sticker",
  ghost:
    "border-transparent bg-transparent text-ink hover:bg-ink hover:text-paper",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-[0.95rem]",
  lg: "min-h-12 px-7 py-3.5 text-base sm:text-lg",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if (props.href !== undefined) {
    const { href, external, onClick } = props;

    if (external || /^(https?:|mailto:|tel:)/.test(href)) {
      return (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classes}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {children}
    </button>
  );
}
