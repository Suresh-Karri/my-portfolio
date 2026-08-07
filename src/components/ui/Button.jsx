function Button({
  children,
  variant = "primary",
  ...props
}) {
  const styles =
    variant === "primary"
      ? "bg-blue-600 hover:bg-blue-700 text-white"
      : "border border-slate-700 hover:bg-slate-800";

  return (
    <button
      {...props}
      className={`rounded-xl px-6 py-3 font-semibold transition ${styles}`}
    >
      {children}
    </button>
  );
}

export default Button;