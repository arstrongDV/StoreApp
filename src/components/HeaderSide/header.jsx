import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { toggleForm } from '../../features/user/userSlice'

import style from '../styles/Header.module.css'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '../../utils/routes'

import LOGO from '../../images/logo.png'
import AVATAR from '../../images/avatar.png'
import SEARCH from '../../images/icons/search_icon.png'
import BAG from '../../images/icons/bag_icon.png'
import HEART from '../../images/icons/heart_icon.png'
import { useGetProductsQuery } from '../../features/api/apiSlice'


const Header = () => {
  const { currentUser, cart } = useSelector(({ user }) => user)

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [values, setValues] = useState({ name: "Guast", avatar: AVATAR });
  const [searchValues, setSearchValues] = useState("");

  const { data, isLoading } = useGetProductsQuery({ title: searchValues });

  const handleClick = () => {
    if(!currentUser) dispatch(toggleForm(true))
    else navigate(ROUTES.PROFILE);
  }

  const handleSearch = ({target: { value }}) => {
    setSearchValues(value);
  }

  useEffect(() => {
    if (!currentUser) return;
    setValues(currentUser);
  }, [currentUser]);

  return (
    <div className={style.header}>
      <div className={style.logo}>
        <Link to={ROUTES.HOME}>
            <img src={LOGO} alt='logo' />
        </Link>
      </div>
      
      <div className={style.info}>
        <div className={style.user} onClick={handleClick}>
          <div className={style.avatar} style={{ backgroundImage: `url(${values.avatar})` }} />
          <div className={style.username}>{values.name}</div>
        </div>
      </div>

      <form className={style.form}>
        <div className={style.icon}>
          <img src={SEARCH} alt='search_icon' />
        </div> 
        <div className={style.input}>
          <input 
            type="search" 
            name='search' 
            placeholder='Search for anything...' 
            autoComplete='off' 
            onChange={handleSearch} 
            value={searchValues}
          />
        </div>
        {searchValues &&  <div className={style.box}>
            {isLoading ? "Loading..." : data.length === 0 ? "No results" : (
              data.map(({title, images, id}) => {
                return (
                  <Link to={`products/${id}`} key={id} onClick={() => {setSearchValues("")}}>
                    <div className={style.image} style={{backgroundImage: `url(${images[0]})`}} />
                    <div className={style.title}>
                        {title}
                    </div>
                  </Link>
                )
              })
            )}
          </div>}
      </form>
      <div className={style.account}>
        <Link to={ROUTES.FAVORITES} className={style.favorites}>
          <img src={HEART} alt='favorite_icon' />
        </Link>
        <Link to={ROUTES.CART} className={style.cart}>
          <img src={BAG} alt='bag_icon' />
          {cart.length ? (
               <span className={style.count}>{cart.length}</span>
            ): <div></div>}
        </Link>
      </div>
    </div>
  )
}

export default Header
