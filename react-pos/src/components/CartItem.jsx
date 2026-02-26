export default function CartItem({ item, onUpdateQuantity, onRemove }) {
    // item: { id, name, price, quantity, ... }

    return (
        <div className="flex items-center gap-3 py-4 border-b border-gray-100 last:border-0">
            <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">{item.name}</h4>
                <div className="text-sm text-gray-500 mt-0.5">
                    ${item.price.toFixed(2)}
                </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-1 border border-gray-200">
                <button
                    onClick={() => {
                        if (item.quantity > 1) {
                            onUpdateQuantity(item.id, item.quantity - 1);
                        } else {
                            onRemove(item.id);
                        }
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-gray-600 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 active:scale-95 transition-transform touch-manipulation"
                    aria-label="Decrease quantity"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                </button>

                <span className="min-w-[2rem] text-center font-semibold text-gray-900 select-none">
                    {item.quantity}
                </span>

                <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-gray-600 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 active:scale-95 transition-transform touch-manipulation"
                    aria-label="Increase quantity"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </div>

            <div className="w-16 text-right font-semibold text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    );
}
