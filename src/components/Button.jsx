function Button({
  children,
  icon,
  iconPosition = 'left',
  variant = 'primary', // 'primary' or 'outline'
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseClasses = 'px-6 py-2 rounded-3xl font-medium transition-colors flex items-center justify-center gap-2';
  
  // Variant styles
  const variantClasses = {
    primary: 'bg-[#6061F7] text-white hover:bg-[#5051E6]',
    outline: 'bg-white text-black border border-black hover:bg-gray-50'
  };
  
  const iconElement = icon && (
    <span className="flex items-center">
      {typeof icon === 'string' ? (
        <img src={icon} alt="" className="w-4 h-4" />
      ) : (
        icon
      )}
    </span>
  );

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {iconPosition === 'left' && iconElement}
      <span>{children}</span>
      {iconPosition === 'right' && iconElement}
    </button>
  );
}

export default Button;

