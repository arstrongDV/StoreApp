import React from 'react'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

import style from '../styles/Favorites.module.css'
import HURT from '../../images/icons/heart_icon.png'

const Favorites = () => {

  const { favorites } = useSelector(({ user }) => user);
  debugger
  return (
    <div className={style.favorite}>
      {favorites.length === 0 && <div>No Favorites Now</div>}
      <div className={style.list}>
        {favorites.map(({id, images, title, category: { name: cat }, price}) => (
          <Link to={`/products/${id}`} key={id} className={style.product}>
          <div className={style.image} style={{ backgroundImage: `url(${images[0]})` }} />
          <div className={style.iconHurt}>
            <img src={HURT} alt='hurt' />
          </div>
          <div className={style.wrapper}>
            <h3 className={style.title}>{title}</h3>
          </div>
          <div className={style.cat}>{cat}</div>
          <div className={style.info}>
            <div className={style.prices}>
              <div className={style.price}>{price}$</div>
            </div>
          </div>
        </Link>
        ))}
      </div>
    </div>
  )
}

export default Favorites;
