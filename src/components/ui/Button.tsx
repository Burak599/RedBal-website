import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "primary"
  | "red"
  | "outline"
  | "outlineDark"
  | "dark";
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
  "inline-flex select-none items-center justify-center gap-2 rounded-md border-2 px-5 font-display font-black italic uppercase leading-none tracking-wide transition-[transform,background-color,color,border-color] duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  // Yellow on dark/red surfaces
  primary:
    "border-yellow bg-yellow text-ink hover:border-white hover:bg-white hover:text-ink",
  // Red on dark/yellow surfaces
  red: "border-red bg-red text-white hover:border-red-deep hover:bg-red-deep",
  // White outline on dark/red surfaces
  outline:
    "border-white/70 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink",
  // Ink outline on yellow surfaces
  outlineDark:
    "border-ink bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-yellow",
  // Ink fill on yellow surfaces
  dark: "border-ink bg-ink text-white hover:border-ink hover:bg-white hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-sm",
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
