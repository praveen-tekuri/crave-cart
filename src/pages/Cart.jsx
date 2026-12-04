import { useDispatch, useSelector } from 'react-redux'
import ResCategoryContent from '../components/ResCategoryContent';
import { clearCart, decrementItems, incrementItems, removeItem } from '../store/cartSlice';

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const handleDecrementItem = (itemId) => dispatch(decrementItems(itemId));
  const handleIncrementItem = (itemId) => dispatch(incrementItems(itemId));
  const handleRemoveItem = (itemId) => dispatch(removeItem(itemId));

 const cartTotals = cartItems.reduce((totals, item) => {
    const {price, defaultPrice} = item.card.info;
    totals.totalQuantity += item.quantity;
    totals.subTotal += (price ?? defaultPrice) * item.quantity;
    return totals;
 },{totalQuantity: 0, subTotal: 0});
  
  return (
    <div className='cart'>
        <h1>Cart Summary</h1>
        {cartItems.length === 0 ? (<h3>You don't have items in the cart, please Add</h3>): (
            <>
                <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
                <div className="cartSummary">
                    <div className="cartSummary__items">
                        <ResCategoryContent 
                            itemCards={cartItems} 
                            cartControls={{
                                onRemove: handleRemoveItem,
                                onDecrement: handleDecrementItem,
                                onIncrement: handleIncrementItem,
                            }}
                            />
                    </div>
                    <div className="cartSummary__totals">
                        <h3>Totals</h3>
                        <h4>Total Quantity: {cartTotals.totalQuantity}</h4>
                        <h4>Sub Total: ₹ {(cartTotals.subTotal / 100).toFixed(2)}</h4>
                    </div>
                </div>
            </>
        )}
    </div>
  )
}

export default Cart