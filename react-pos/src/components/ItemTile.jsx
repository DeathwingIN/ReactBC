export default function ItemTile({ item, onAddToCart }) {
    // item: { id, name, price, imageUrl }

    return (
        <button
            onClick={() => onAddToCart(item)}
            className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-md hover:ring-blue-500 active:scale-[0.98] outline-none touch-manipulation text-left w-full h-full"
        >
            <div className="h-40 w-full overflow-hidden bg-gray-100 flex items-center justify-center">
                {item.imageUrl ? (
                    <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                        }}
                    />
                ) : null}
                {/* Placeholder if no image or image fails */}
                <div className={`h-full w-full items-center justify-center bg-gray-100 text-gray-400 ${item.imageUrl ? 'hidden' : 'flex'}`}>
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </div>
            </div>
            <div className="flex flex-1 flex-col justify-between p-4 bg-white">
                <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight">
                    {item.name}
                </h3>
                <div className="mt-2 text-lg font-bold text-blue-600">
                    ${item.price.toFixed(2)}
                </div>
            </div>
        </button>
    );
}
