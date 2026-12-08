import { Link } from 'react-router';
import { Fragment } from 'react';
import { OrdersHeader } from './OrdersHeader';
import { ProductDetails } from './ProductDetails';

export function OrdersGrid({orders, loadCart}) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">

            <OrdersHeader order={order} />

            <div className="order-details-grid">
              {order.products.map((orderProduct) => {
                return (
                  <Fragment key={orderProduct.product.id}>
                    <div className="product-image-container">
                      <img src={orderProduct.product.image} />
                    </div>

                    <ProductDetails orderProduct={orderProduct} loadCart={loadCart} />

                    <div className="product-actions">
                      <Link to={`/tracking/${order.id}/${orderProduct.product.id}`}>
                        <button className="track-package-button button-secondary">
                          Track package
                        </button>
                      </Link>
                    </div>
                  </Fragment>
                )
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}