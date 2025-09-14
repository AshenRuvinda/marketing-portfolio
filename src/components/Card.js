function Card({ title, description, image, alt, children }) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow duration-200">
        {image && (
          <img
            src={image}
            alt={alt}
            className="w-full h-48 object-cover rounded-md mb-4"
          />
        )}
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
        {children}
      </div>
    );
  }
  
  export default Card;
