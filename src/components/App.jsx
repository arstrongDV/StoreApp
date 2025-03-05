import React, { useEffect } from 'react';
import './styles/App.css';

import RoutesApp from './Routes/Routes';
import Sidebar from './Sidebar/sidebar';
import Header from './HeaderSide/header';
import Footer from './Footer/footer';
import { useDispatch, useSelector } from 'react-redux';

import { getCategories } from '../features/categories/catrgoriesSlice';
import { getProducts } from '../features/products/productsSlice';
import Poster from './Poster/poster';
import UserForm from './User/userForm';
import { setAlert } from '../features/products/productsSlice';
import Alert from './common/alert';

let App = () => {
  let dispatch = useDispatch();

  const { alert } = useSelector(({products}) => products)

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getProducts())
  }, [dispatch]);

  useEffect(() => {
    if (alert.isAlert) {
        const timer = setTimeout(() => {
            dispatch(setAlert({ title: '', isAlert: false }));
        }, 3000); 

        return () => clearTimeout(timer);
    }
}, [alert, dispatch]);

  return (
    <div className='app'>
      <Header />
      <UserForm />
      <div>
          {alert.isAlert && <Alert title={alert.title} />}
        </div>
      <div className='main-content'>
        <Sidebar />
        <Poster />
      </div>
      <div className='container'>
        <RoutesApp />
      </div>
      <Footer />
    </div>
  );
};

export default App;
