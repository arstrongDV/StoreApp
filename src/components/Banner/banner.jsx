import React from 'react'

import style from '../styles/Banner.module.css'

import BG from '../../images/santaSales.png'

const Banner = () => {
  return (
    <section className={style.banner}>
        <div className={style.left}>
            <p>
                NEW YEAR
                <span> SALE</span>
            </p>
            <button className={style.more}>See more</button>
        </div>
        <div className={style.right} style={{backgroundImage: `url(${BG})`}}>
            <p className={style.discount}>
                save up to <span>50%</span> off
            </p>
        </div>
    </section>
  )
}

export default Banner;
