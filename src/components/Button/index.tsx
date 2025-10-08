import styles from "./styles.module.scss";
import type { ButtonProps, ButtonSize, ButtonType } from "./type";

const buttonSize: ButtonSize = {
  small: "button--small",
  medium: "button--medium",
  large: "button--large",
};

const buttonType: ButtonType = {
  primary: "button--primary",
  secondary: "button--secondary",
  disabled: "button--disabled",
};
const Button = ({
  type,
  variant = "primary",
  size = "large",
  disabled,
  fullWidth,
  children,
  className,
  onClick,
}: ButtonProps) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={[
      styles.button,
      styles[buttonType[variant]],
      styles[buttonSize[size]],
      `${disabled ? styles[buttonType.disabled] : ""}`,
      `${fullWidth ? styles["button--full"] : ""}`,
      className || "",
    ].join(" ")}
  >
    {children}
  </button>
);

export default Button;
