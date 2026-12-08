import { Link } from 'react-router';
import axios from 'axios';
import { useState, useEffect, Fragment } from 'react';
import BuyAgainIcon from '../../assets/images/icons/buy-again.png';
import { Header } from '../../components/Header';
import { OrdersHeader } from './OrdersHeader';
import { ProductDetails } from './ProductDetails';
import { OrdersGrid } from './OrdersGrid';
import './OrdersPage.css';

export function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrdersData = async () => {
      const response = await axios.get('/api/orders?expand=products')     
        setOrders(response.data);     
    }
    fetchOrdersData();
  }, []);
  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="./orders-favicon.png" />

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart={loadCart}/>
      </div>
    </>
  );
}