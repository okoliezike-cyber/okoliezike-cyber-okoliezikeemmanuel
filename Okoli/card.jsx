const Card = ({ 
  children, 
  className = '', 
  hover = true,
  padding = 'normal'
}) => {
  const paddingStyles = {
    none: "",
    small: "p-4",
    normal: "p-6",
    large: "p-8"
  };
  
  return (
    <div className={`
      bg-white rounded-2xl shadow-md 
      ${hover ? 'hover-lift cursor-pointer' : ''} 
      ${paddingStyles[padding]} 
      ${className}
    `}>
      {children}
    </div>
  );
};

export default Card;