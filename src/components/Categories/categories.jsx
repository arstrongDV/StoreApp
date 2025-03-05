import React from 'react'
import style from '../styles/Categories.module.css'
import { Link } from 'react-router-dom'

const Categories = ({ title, categories = [], amount }) => {
  const list = categories.slice(0, amount)
  return (
    <section className={style.section}>
      <h2>{title}</h2>
      <div className={style.list}>
        {list.map(({id, name, image}) => (
          <Link to={`categories/${id}`} key={id} className={style.item}>
            <div className={style.image} style={{ backgroundImage: `url(${image})` }} />
            <h3 className={style.title}>{name}</h3>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Categories
