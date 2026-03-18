import { ReactNode } from "react";
import styles from "./Card.module.css";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
}

export const Card = ({
  children,
  className = "",
  padding = "md",
  hoverable = false,
}: CardProps) => {
  const baseClass = styles.card;
  const paddingClass = styles[`padding-${padding}`];
  const hoverClass = hoverable ? styles.hoverable : "";

  return (
    <div className={`${baseClass} ${paddingClass} ${hoverClass} ${className}`}>
      {children}
    </div>
  );
};
