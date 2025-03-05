import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useGetProductQuery } from '../../features/api/apiSlice';
import { ROUTES } from '../../utils/routes';
import Product from './product';
import Products from './products'
import { useDispatch, useSelector } from 'react-redux';
import { getRelatedProducts } from '../../features/products/productsSlice';

const SingleProduct = () => {
    const dispatch = useDispatch();
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, isLoading, isFetching, isSuccess } = useGetProductQuery({ id });
    const { list, related } = useSelector(({ products }) => products)

    useEffect(() => {
        if(!isLoading && !isFetching && !isSuccess){
            navigate(ROUTES.HOME);
        }

    }, [isLoading, isFetching, isSuccess])

    useEffect(() => {
      if(!data || !list.length) return;
      dispatch(getRelatedProducts(data.category.id))
    }, [data, dispatch, list.length])

  return (
    <div>
        {!data ? <section>NO ITEMS FOUND</section> : <Product {...data} />}
        <Products products={related} amount={5} title="Related Products" />
    </div>
  )
}

export default SingleProduct
