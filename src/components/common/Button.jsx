import React from "react";

const Button = ({
  children,
  onClick,
  type = "button",
  active = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        px-3 py-2 rounded-md text-sm font-medium transition
        ${
          active
            ? "bg-black text-white dark:bg-white dark:text-black"
            : "bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;