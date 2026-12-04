import { useDispatch, useSelector } from 'react-redux'
import ResCategoryContent from '../components/ResCategoryContent';
import { clearCart, removeItem } from '../store/cartSlice';

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const handleRemoveItem = (resId) => dispatch(removeItem(resId));
  return (
    <div className='cart'>
        <h1>Cart Summary</h1>
        {cartItems.length === 0 ? (<h3>You don't have items in the cart, please Add</h3>): (
            <>
                <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
                <div className="cartSummary">
                    <div className="cartSummary__items">
                        <ResCategoryContent itemCards={cartItems} onRemove = {handleRemoveItem} />
                    </div>
                    <div className="cartSummary__totals">
                        <h3>Totals</h3>
                    </div>
                </div>
            </>
        )}
    </div>
  )
}

export default Cart