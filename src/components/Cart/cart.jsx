import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { sumBy } from '../../utils/common';
import { addItemToCart, removeItemFromCart } from '../../features/user/userSlice';
import { setAlert } from '../../features/products/productsSlice';

import style from '../styles/Cart.module.css'
import MINUS from '../../images/icons/minus.png'
import PLUS from '../../images/icons/plus.png'
import { Link } from 'react-router-dom';

const Cart = () => {
    const dispatch = useDispatch()
    const { cart } = useSelector(({ user }) => user);

    let changeQuantity = (item, quantity) => {
        dispatch(addItemToCart({...item, quantity}));
    }

    let removeItem = (item) => {
        dispatch(removeItemFromCart(item))
        dispatch(setAlert({ title: 'You removed an item from Cart!', isAlert: true })); 
    }

  return (
    <section className={style.cart}>
      <h2 className={style.title}>Your cart</h2>
      {!cart.length ? (
        <div className={style.empty}>Here is empty</div>
      ) : (
        <>
        <div className={style.list}>
            {cart.map((item) => {
                const { title, category, images, price, id, quantity } = item;
                return(
                    <div className={style.item} key={id}>
                        <Link to={`/products/${id}`} className={style.image} style={{backgroundImage: `url(${images[0]})`}} />
                        <div className={style.info}>
                            <div className={style.name}>{title}</div>
                            <div className={style.category}>{category.name}</div>
                        </div>
                        <div className={style.price}>{price}$</div>
                        <div className={style.quantity}>
                            <div className={style.minus} onClick={() => changeQuantity(item, Math.max(1, quantity-1))}>
                                <img src={MINUS} alt='minus' />
                            </div>
                            <span>{quantity}</span>
                            <div className={style.plus} onClick={() => changeQuantity(item, Math.max(1, quantity+1))}>
                                <img src={PLUS} alt='plus' />
                            </div>
                        </div>
                        <button className={style.remove} onClick={() => removeItem(item)}>
                            Remove from cart
                        </button>
                        <div className={style.total}>{price * quantity}$</div>
                    </div>    
                )
            })}
        </div>
        <div className={style.actions}>
            <div className={style.total}>
                TOTAL PRICE: {" "}
                <span>
                    {sumBy(cart.map(({quantity, price}) => quantity * price))}$
                </span>
            </div>
            <button className={style.proccesed}>Proccesed to checkout</button>
        </div>
        </>
        
      )}
    </section>
  )
}

export default Cart
