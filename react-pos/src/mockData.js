export const MOCK_ITEMS = [
    { id: "1000", name: "Bicycle", price: 450.00, imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=500&q=80" },
    { id: "1001", name: "Helmet", price: 50.00, imageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=500&q=80" },
    { id: "1002", name: "Water Bottle", price: 15.00, imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&q=80" },
    { id: "1003", name: "Cycling Gloves", price: 25.00, imageUrl: "https://images.unsplash.com/photo-1514867156942-7a763fb4e815?w=500&q=80" },
    { id: "1004", name: "Tire Pump", price: 35.00, imageUrl: "https://images.unsplash.com/photo-1506544715783-cdaebdb86720?w=500&q=80" },
    { id: "1005", name: "Bike Lock", price: 40.00, imageUrl: "https://images.unsplash.com/photo-1509315811345-672d83ef2fbc?w=500&q=80" },
];

export function injectMockDataLocally() {
    if (typeof window !== 'undefined') {
        // Mimic the delayed loading from Business Central
        setTimeout(() => {
            if (window.reactApp && window.reactApp.loadItems) {
                console.warn("Running outside BC. Injecting mock data for local testing...");
                window.reactApp.loadItems(MOCK_ITEMS);
            }
        }, 500);
    }
}
