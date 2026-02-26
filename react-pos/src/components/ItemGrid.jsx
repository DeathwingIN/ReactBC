import { useState } from 'react';
import ItemTile from './ItemTile';

export default function ItemGrid({ items, onAddToCart }) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex h-full flex-col">
            {/* Search Bar Header */}
            <div className="flex-none p-6 pb-2">
                <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        className="block w-full rounded-md border-0 py-3 pl-10 pr-4 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-lg sm:leading-6"
                        placeholder="Search items by name or number..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            {/* Empty State */}
            {(!items || items.length === 0) && (
                <div className="flex flex-1 items-center justify-center p-8 text-center text-gray-500">
                    <div>
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <h3 className="mt-4 text-lg font-medium text-gray-900">No items available</h3>
                        <p className="mt-1">Items will appear here once loaded from Business Central.</p>
                    </div>
                </div>
            )}

            {/* No Search Results */}
            {items && items.length > 0 && filteredItems.length === 0 && (
                <div className="flex flex-1 items-center justify-center p-8 text-center text-gray-500">
                    <div>
                        <h3 className="mt-4 text-lg font-medium text-gray-900">No matches found</h3>
                        <p className="mt-1">Try adjusting your search for "{searchQuery}".</p>
                    </div>
                </div>
            )}

            {/* Item Grid */}
            {filteredItems.length > 0 && (
                <div className="flex-1 overflow-y-auto p-6 pt-4">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 auto-rows-fr">
                        {filteredItems.map((item) => (
                            <div key={item.id} className="h-full">
                                <ItemTile item={item} onAddToCart={onAddToCart} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
