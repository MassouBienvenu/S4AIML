import { ButtonHTMLAttributes, ReactNode, cloneElement, isValidElement } from "react";
import styles from "./Button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  asChild?: boolean;
}

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className = "",
  disabled,
  asChild = false,
  ...props
}: ButtonProps) => {
  const baseClass = styles.button;
  const variantClass = styles[`variant-${variant}`];
  const sizeClass = styles[`size-${size}`];
  const combinedClassName = `${baseClass} ${variantClass} ${sizeClass} ${isLoading ? styles.loading : ""} ${className}`;
  
  if (asChild && isValidElement(children)) {
    const childElement = children as React.ReactElement<any>;
    return cloneElement(childElement, {
       className: `${combinedClassName} ${childElement.props.className || ""}`.trim(),
       ...props
    });
  }

  return (
    <button
      className={combinedClassName}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading ? (
        <span className={styles.spinnerWrapper}>
          <span className={styles.spinner} />
        </span>
      ) : null}
      <span className={styles.content}>{children}</span>
    </button>
  );
};
