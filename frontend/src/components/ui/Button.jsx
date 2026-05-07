const Button = ({ children, className = '', ...props }) => {
  return (
    <button className={`inline-flex items-center justify-center rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-400 ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
