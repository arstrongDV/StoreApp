import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../Home/home';
import { ROUTES } from '../../utils/routes';
import SingleProduct from '../Products/singleProduct';
import Profile from '../Profile/profile';
import SingleCategory from '../Categories/singleCategory';
import Cart from '../Cart/cart';
import Favorites from '../Favorites/favorites';

const RoutesApp = () => (
  <Routes>
    <Route index element={<Home />} />
    <Route path={ROUTES.PRODUCT} element={<SingleProduct />} />
    <Route path={ROUTES.PROFILE} element={<Profile />} />
    <Route path={ROUTES.CATEGORY} element={<SingleCategory />} />
    <Route path={ROUTES.CART} element={<Cart />} />
    <Route path={ROUTES.FAVORITES} element={<Favorites />} />
  </Routes>
);

export default RoutesApp;
