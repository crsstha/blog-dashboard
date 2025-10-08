import type { ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";

export type ButtonTypeGroup = "primary" | "secondary" | "disabled";

export type ButtonSizeGroup = "small" | "medium" | "large";

export type ButtonType = {
  [k in ButtonTypeGroup]: string;
};

export type ButtonSize = {
  [k in ButtonSizeGroup]: string;
};

export interface ButtonProps
  extends DetailedHTMLProps<
    ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  type?: "button" | "submit" | "reset";
  variant?: ButtonTypeGroup;
  fullWidth?: boolean;
  size?: ButtonSizeGroup;
  children: string | ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: (() => void) | ((e: React.MouseEvent<HTMLButtonElement>) => void);
}
