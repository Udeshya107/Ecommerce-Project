import { Product } from './Product';
import CheckmarkIcon from '../../assets/images/icons/Checkmark.png';

export function ProductsGrid({products, loadCart}) {
  return (
    <div className="products-grid">
      {products.map((product) => {        
        return (
          <Product key={product.id} product={product} loadCart={loadCart} />
        );
      })}

    </div>
  );
}