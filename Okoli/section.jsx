const Section = ({ 
  children, 
  id = '', 
  className = '',
  background = 'white'
}) => {
  const backgrounds = {
    white: "bg-white",
    gray: "bg-gray-50",
    gradient: "bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 text-white",
    dark: "bg-gray-900 text-white"
  };
  
  return (
    <section 
      id={id} 
      className={`py-20 ${backgrounds[background]} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

export default Section;