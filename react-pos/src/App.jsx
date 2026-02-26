import { useState, useEffect } from 'react';
import LayoutSplitter from './components/LayoutSplitter';
import ItemGrid from './components/ItemGrid';
import CartSidebar from './components/CartSidebar';

function App() {
  const [availableItems, setAvailableItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [customerNo, setCustomerNo] = useState("C00010"); // Hardcoded default, can be updated via init payload

  // 1. Establish The Bridge (Communication Layer)
  useEffect(() => {
    console.log("React POS loading... Setting up BC Bridge.");

    // Expose functions to the global window object so BC can call them
    if (!window.reactApp) {
      window.reactApp = {};
    }

    // BC -> React: Load items payload (Must match AL procedure name exactly)
    window.loadItems = (jsonData) => {
      try {
        console.log("RECEIVED PAYLOAD FROM AL:", jsonData);
        const items = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
        console.log("React POS loaded items from BC:", items);
        setAvailableItems(items);
      } catch (error) {
        console.error("Failed to parse items from BC:", error);
      }
    };

    // Optional: INIT function if you need to pass settings (like Customer No.)
    window.init = (settingsData) => {
      try {
        const settings = typeof settingsData === 'string' ? JSON.parse(settingsData) : settingsData;
        if (settings.customerNo) {
          setCustomerNo(settings.customerNo);
          console.log("React POS initialized with Customer No:", settings.customerNo);
        }
      } catch (error) {
        console.error("Failed to parse init settings from BC:", error);
      }
    };

    // Tell BC the Add-in is ready (if needed for the Control Add-in)
    if (window.Microsoft && window.Microsoft.Dynamics && window.Microsoft.Dynamics.NAV) {
      try {
        window.Microsoft.Dynamics.NAV.InvokeExtensibilityMethod('ControlAddInReady', []);
      } catch (e) {
        console.warn("ControlAddInReady not defined in BC or testing locally.");
      }
    }

    return () => {
      // Cleanup if needed
      if (window.reactApp) {
        delete window.reactApp.loadItems;
        delete window.reactApp.init;
      }
    };
  }, []);

  // 2. React UI Interactions
  const handleAddToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(cartItem => cartItem.id === item.id);
      if (existing) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev =>
      prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    );
  };

  const handleRemove = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // 3. React -> BC: Send Outbound Actions (Checkout)
  const handleCheckout = () => {
    // Construct the explicit cart data structure required
    const cartPayload = {
      customerNo: customerNo,
      lines: cartItems.map(item => ({
        itemId: item.id,
        quantity: item.quantity
      }))
    };

    const cartJsonString = JSON.stringify(cartPayload);
    console.log("React POS sending Checkout payload to BC:", cartPayload);

    // Call proprietary hook (only available when running in BC)
    if (window.Microsoft && window.Microsoft.Dynamics && window.Microsoft.Dynamics.NAV) {
      try {
        // According to the constraint: Microsoft.Dynamics.NAV.InvokeExtensibilityMethod('OnCreateSalesOrder', [cartJsonString])
        window.Microsoft.Dynamics.NAV.InvokeExtensibilityMethod('OnCreateSalesOrder', [cartJsonString]);
      } catch (error) {
        console.error("Error invoking OnCreateSalesOrder:", error);
        alert("Checkout simulated locally! Payload: " + cartJsonString);
      }
    } else {
      // Local fallback for testing
      console.warn("Not running within Business Central Control Add-in environment.");
      alert(`Local Checkout Success!\nCustomer: ${customerNo}\nItems: ${cartItems.length}\nPayload sent to console.`);
    }

    // Clear cart after checkout attempt
    setCartItems([]);
  };

  return (
    <LayoutSplitter
      leftPanel={<ItemGrid items={availableItems} onAddToCart={handleAddToCart} />}
      rightPanel={
        <CartSidebar
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
      }
    />
  );
}

export default App;
