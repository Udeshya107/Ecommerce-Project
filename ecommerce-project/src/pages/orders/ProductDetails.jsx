import dayjs from 'dayjs';
import axios from 'axios';
import BuyAgainIcon from '../../assets/images/icons/buy-again.png';

export function ProductDetails({orderProduct, loadCart}) {

  const addToCart = async () => {
    await axios.post('/api/cart-items', {
      productId: orderProduct.product.id,
      quantity:1
    });
    await loadCart();
  };

  return (
    <div className="product-details">
      <div className="product-name">
        {orderProduct.product.name}
      </div>
      <div className="product-delivery-date">
        Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
      </div>
      <div className="product-quantity">
        Quantity: {orderProduct.quantity}
      </div>
      <button className="buy-again-button button-primary"
        onClick={addToCart}>
        <img className="buy-again-icon" src={BuyAgainIcon} />
        <span className="buy-again-message">Add to Cart</span>
      </button>
    </div>
  );
}