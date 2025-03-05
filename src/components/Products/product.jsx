import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/routes';
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart, addItemToFavorites, deleteItemFromFavorites } from '../../features/user/userSlice';
import { setAlert } from '../../features/products/productsSlice';

import style from '../styles/Product.module.css'
import HEART from '../../images/icons/heart_icon.png'

const SIZES = [4, 4.5, 5];

const Product = (item) => {
  const { description, price, title, images } = item;

  const dispatch = useDispatch();

  const [currentImage, setCurrentImage] = useState(images[0]);
  const [currentSize, setCurrentSize] = useState();
  const {liked} = useSelector(({products}) => products)
  const { favorites, currentUser } = useSelector(({ user }) => user);
  const isFavorite = favorites.some(({ id }) => id === item.id);

  const [LikeCount, AddToLikeCount] = useState(liked);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    setCurrentImage(images[0]);
  }, [images])

const addToCart = () => {
  if (!currentSize || !currentUser) return;
  dispatch(addItemToCart(item));
  dispatch(setAlert({ title: 'You added an item to the cart!', isAlert: true })); 
};

  const addToFavorites = () => {
    if(!currentUser) return;
    dispatch(addItemToFavorites(item))
    if(!hasLiked) AddToLikeCount(LikeCount+1);
    setHasLiked(true)
    dispatch(setAlert({ title: 'You added an item to favorites!', isAlert: true })); 
  }

  const deleteFromFavorites = () => {
    dispatch(deleteItemFromFavorites(item))
    if(hasLiked) AddToLikeCount(LikeCount-1);
    setHasLiked(false)
    dispatch(setAlert({ title: 'You removed an item from favorites!', isAlert: true })); 
  }

  return (
    <section className={style.product}>
      <div className={style.images}>
        <div className={style.images} style={{backgroundImage: `url(${currentImage})`}} />
        {images.map((image, i) => (
            <div 
                key={i} 
                className={currentImage === image ? style.imageActive : style.image} 
                style={{backgroundImage: `url(${image})`}} 
                onClick={() => {
                setCurrentImage(image);
                }} 
            />
        ))}
      </div>
      <div className={style.info}>
        <h1 className={style.title}>{title}</h1>
        <div className={style.price}>{price}$</div>
        <div className={style.color}>
            <span>Color: </span> Green
        </div>
        <div className={style.sizes}>
            <span>Sizes: </span> 
            <div className={style.list}>
                {SIZES.map((size) => (
                    <div className={currentSize == size ? style.sizeActive : style.size} key={size}  onClick={() => {
                        setCurrentSize(size)
                    }}>
                        {size}
                    </div>
                ))}
            </div>
        </div>
      </div>
      <p className={style.description}>{description}</p>
      <div className={style.actions}>
            <button onClick={addToCart} className={currentSize && currentUser ? style.add : style.addDisable}>Add to card</button>
            {!isFavorite ? (
              <button onClick={addToFavorites} className={style.favourite}>Add to favorites</button>
            ): (
              <button onClick={deleteFromFavorites} className={style.favourite}>Remove from favorites</button>
            )}
      </div>
      <div className={style.bottom}>
        <div className={style.purchased}>19 people purchased</div>
        <Link to={ROUTES.HOME}>
            Return to store
        </Link>
      </div>
      <div className={style.liked}>
        <img className={style.heart} src={HEART} alt='favorite_icon' /> <p className={style.countLike}>{LikeCount}</p>
      </div>
    </section>
  )
}

export default Product
