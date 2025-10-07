// Removed: import "./productCard.css"
// The styling is now done inline with Tailwind classes

export default function ProductCard(props){

    // console.log(props) // Keeping the console log is fine

    return(
        <div className="max-w-xs rounded overflow-hidden shadow-lg p-4 m-4 bg-white transform transition duration-500 hover:scale-105">
            {/* Image Section */}
            <img 
                className="w-full h-48 object-cover" 
                src={props.image} 
                alt={props.name} 
            />
            
            {/* Content Section */}
            <div className="px-6 py-4">
                <h1 className="font-bold text-xl mb-2 text-gray-800">
                    {props.name}
                </h1>
                <p className="text-gray-700 text-lg font-semibold">
                    Price: <span className="text-indigo-600">${props.price}</span>
                </p>
            </div>
            
            {/* Button Section */}
            <div className="px-6 pt-4 pb-2">
                <button 
                    className="bg-indigo-500 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded transition duration-150 ease-in-out w-full"
                    // onClick={handleViewMore} // You'd add an actual handler here
                >
                    View More
                </button>
            </div>
        </div>
    )
}
