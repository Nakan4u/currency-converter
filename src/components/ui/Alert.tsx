import type { ReactNode } from "react";

type AlertVariant = "error" | "info" | "success";

interface AlertProps {
  children: ReactNode;
  variant?: AlertVariant;
}

export const Alert = ({ children, variant = "info" }: AlertProps) => {
  return (
    <div className={`alert alert-${variant}`} role={variant === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
};
