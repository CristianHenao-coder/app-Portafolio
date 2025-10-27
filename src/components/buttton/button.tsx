"use client";

import React from "react";
import styles from "./button.module.css";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
}

const Button: React.FC<ButtonProps> = ({
  text,
  onClick,
  type = "button",
  variant = "primary",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.btn} ${
        variant === "secondary" ? styles.secondary : styles.primary
      }`}
    >
      {text}
    </button>
  );
};

export default Button;
