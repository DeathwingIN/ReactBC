import CartItem from './CartItem';
import CheckoutButton from './CheckoutButton';

export default function CartSidebar({ cartItems, onUpdateQuantity, onRemove, onCheckout }) {
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="flex h-full flex-col bg-white border-l border-gray-200 shadow-sm relative z-10">
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 bg-white z-10 shrink-0">
                <h2 className="text-xl font-bold text-gray-900 tracking-tight">Current Order</h2>
                {itemCount > 0 && (
                    <span className="flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-blue-100 px-2 text-xs font-bold text-blue-700">
                        {itemCount}
                    </span>
                )}
            </div>

            <div className="flex-1 overflow-y-auto px-4 sm:px-6">
                {cartItems.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-gray-500">
                        <svg className="h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <p className="text-center font-medium">Cart is empty</p>
                        <p className="text-sm mt-1">Tap an item to add it</p>
                    </div>
                ) : (
                    <div className="py-2">
                        {cartItems.map((item) => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onUpdateQuantity={onUpdateQuantity}
                                onRemove={onRemove}
                            />
                        ))}
                    </div>
                )}
            </div>

            <CheckoutButton total={total} itemCount={itemCount} onCheckout={onCheckout} />
        </div>
    );
}
