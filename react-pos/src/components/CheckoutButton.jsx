export default function CheckoutButton({ total, itemCount, onCheckout }) {
    const disabled = itemCount === 0;

    return (
        <div className="mt-auto border-t border-gray-200 bg-white p-4 sm:p-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
            <div className="flex items-center justify-between mb-4">
                <span className="text-base font-medium text-gray-500">Total</span>
                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
            </div>

            <button
                onClick={onCheckout}
                disabled={disabled}
                className={`w-full flex items-center justify-center py-4 px-8 rounded-xl text-lg font-semibold text-white shadow-md transition-all touch-manipulation ${disabled
                        ? 'bg-gray-300 cursor-not-allowed shadow-none'
                        : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]'
                    }`}
            >
                <span>Checkout</span>
                {itemCount > 0 && (
                    <span className="ml-2 bg-blue-700 px-2 py-0.5 rounded-full text-sm">
                        {itemCount} {itemCount === 1 ? 'item' : 'items'}
                    </span>
                )}
            </button>
        </div>
    );
}
