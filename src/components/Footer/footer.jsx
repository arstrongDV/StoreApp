import React from 'react'
import style from '../styles/Footer.module.css'
import { Link } from 'react-router-dom'
import { ROUTES } from '../../utils/routes'

import LOGO from '../../images/logo.png'
import INSTAGRAM from '../../images/icons/instagram_icon.png'
import FACEBOOK from '../../images/icons/facebook_icon.png'
import YOUTUBE from '../../images/icons/youtube_icon.png'

const Footer = () => {
  return (
    <section className={style.footer}>
      <div className={style.logo}>
        <Link to={ROUTES.HOME}>
            <img src={LOGO} alt='logo' />
        </Link>
      </div>

      <div className={style.rights}>
        Develop by <a 
            href='https://yeezy.com'
            target='_blank'
            >ARSTRONG_CP</a>
      </div>

      <div className={style.socials}>
        <a href='https://instagram.com'>
          <img src={INSTAGRAM} alt='instagram_icon' />
        </a>

        <a href='https://facebook.com'>
          <img src={FACEBOOK} alt='facebook_icon' />
        </a>

        <a href='https://youtube.com'>
          <img src={YOUTUBE} alt='youtube_icon' />
        </a>
      </div>
    </section>
  )
}

export default Footer
