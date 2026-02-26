import ItemTile from './ItemTile';

export default function ItemGrid({ items, onAddToCart }) {
    if (!items || items.length === 0) {
        return (
            <div className="flex h-full w-full items-center justify-center p-8 text-center text-gray-500">
                <div>
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No items available</h3>
                    <p className="mt-1">Items will appear here once loaded from Business Central.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 auto-rows-fr">
                {items.map((item) => (
                    <div key={item.id} className="h-full">
                        <ItemTile item={item} onAddToCart={onAddToCart} />
                    </div>
                ))}
            </div>
        </div>
    );
}
