import React, { useEffect } from 'react';
import { filteredByPrice } from '../../features/products/productsSlice';
import { useDispatch, useSelector } from 'react-redux';

import Products from '../Products/products';
import Categories from '../Categories/categories';
import Banner from '../Banner/banner';

const Home = () => {
  let dispatch = useDispatch();
  const { products, categories } = useSelector((state) => state);

  useEffect(() => {
    if(!products.list.length) return;

    dispatch(filteredByPrice(100))
  }, [dispatch, products.list.length])

  return (
    <>
      <Products products={products.list} amount={5} title="Trending" />
      <Categories categories={categories.list} amount={5} title="Worth seeing" />
      <Banner />
      <Products products={products.filtered} amount={5} title="Less then 100$" />
    </>
  );
};

export default Home;
