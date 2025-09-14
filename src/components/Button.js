function Button({ children, onClick, className = '' }) {
    return (
      <button
        onClick={onClick}
        className={`bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors duration-200 ${className}`}
      >
        {children}
      </button>
    );
  }
  
  export default Button;
