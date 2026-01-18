import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// TODO: Import and implement the following components:
// - CartItem: Individual cart item component
// - CartSummary: Order summary component
// - CheckoutButton: Proceed to checkout functionality
// - EmptyCart: Empty cart state component

interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  inStock: boolean;
}

interface CartPageProps {}

const CartPage: React.FC<CartPageProps> = () => {
  const navigate = useNavigate();
  
  // TODO: Implement state management for:
  // - Cart items data
  // - Loading and error states
  // - Cart totals (subtotal, tax, shipping, total)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // TODO: Implement cart data fetching
    const fetchCartData = async () => {
      try {
        setLoading(true);
        // TODO: Replace with actual API call
        // const cartData = await cartService.getCart();
        // setCartItems(cartData.items);
        // calculateTotals(cartData.items);
      } catch (error) {
        console.error('Error fetching cart data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCartData();
  }, []);

  // TODO: Implement cart calculations
  const calculateTotals = (items: CartItem[]) => {
    const subtotalValue = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxValue = subtotalValue * 0.08; // 8% tax
    const shippingValue = subtotalValue > 100 ? 0 : 10; // Free shipping over $100
    const totalValue = subtotalValue + taxValue + shippingValue;

    setSubtotal(subtotalValue);
    setTax(taxValue);
    setShipping(shippingValue);
    setTotal(totalValue);
  };

  // TODO: Implement update quantity functionality
  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    setCartItems(prev => {
      const updated = prev.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      );
      calculateTotals(updated);
      return updated;
    });

    // TODO: Update cart in backend
    // cartService.updateItemQuantity(itemId, newQuantity);
  };

  // TODO: Implement remove item functionality
  const handleRemoveItem = (itemId: string) => {
    setCartItems(prev => {
      const updated = prev.filter(item => item.id !== itemId);
      calculateTotals(updated);
      return updated;
    });

    // TODO: Remove item from backend
    // cartService.removeItem(itemId);
  };

  // TODO: Implement checkout functionality
  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    // TODO: Navigate to checkout page or implement checkout flow
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* TODO: Implement EmptyCart component */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Looks like you haven't added any items to your cart yet.</p>
            <button
              onClick={() => navigate('/products')}
              className="btn-primary text-lg px-8 py-3"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              {cartItems.map((item) => (
                <div key={item.id} className="p-6 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center gap-4">
                    {/* Product Image */}
                    <div className="w-20 h-20 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg text-gray-900 truncate">
                        {item.name}
                      </h3>
                      <p className="text-gray-600">Size: {item.size}</p>
                      <p className="text-lg font-semibold text-primary-600">
                        ${item.price}
                      </p>
                      {!item.inStock && (
                        <p className="text-red-600 text-sm">Out of Stock</p>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-50"
                      >
                        -
                      </button>
                      <span className="px-4 py-2 border border-gray-300 rounded-lg min-w-[60px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-lg font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="text-red-600 hover:text-red-800 p-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TODO: Implement CartSummary component */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                
                {shipping > 0 && (
                  <p className="text-sm text-gray-600">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* TODO: Implement CheckoutButton component */}
              <button
                onClick={handleCheckout}
                className="w-full btn-primary text-lg py-3 mt-6"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate('/products')}
                className="w-full btn-secondary text-lg py-3 mt-4"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
