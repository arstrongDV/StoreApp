import React from 'react'
import style from '../styles/Home.module.css'

import PC from '../../images/PC.png'

const Poster = () => {
  return (
    <section className={style.home}>
        <div className={style.title}>BIG SALE 20%</div>
        <div className={style.product}>
          <div className={style.text}>
            <div className={style.subtitle}>the bestseller of 2025</div>
            <h1 className={style.head}>LENNON r2d2 with NVIDIA 5090 TI</h1>
            <button className={style.button}>Shop now</button>
          </div>
          <div className={style.image}>
            <img src={PC} alt='item_img' />
          </div>
        </div>
    </section>
  )
}

export default Poster;
