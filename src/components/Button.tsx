import type { ReactElement } from "react";

interface ButtonProps {
  variant: "primary" | "secondary";
  text: string;
  startIcon?: ReactElement;
  onClick?: () => void;
  fullwidth?: boolean;
}

const variantClasses = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-900",
  secondary: "bg-gray-200 text-indigo-700 hover:bg-gray-400",
};

const defaultStyle = " flex rounded-md font-light px-4 py-2";

export function Button({
  variant,
  text,
  startIcon,
  onClick,
  fullwidth,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`${variantClasses[variant]} ${defaultStyle} cursor-pointer ${
        fullwidth ? "w-full justify-center items-center" : ""
      }`}
    >
      {startIcon && <div className="pr-2">{startIcon}</div>}
      {text}
    </button>
  );
}
