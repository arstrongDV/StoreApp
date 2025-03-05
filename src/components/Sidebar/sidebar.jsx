import React from 'react'
import style from '../styles/Sidebar.module.css'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Sidebar = () => {
  let { list } = useSelector(({ categories }) => categories)
  const listSlice = list.slice(0, 6)
  return (
    <div className={style.sidebar}>
      <div className={style.categories}>CATEGORIES</div>
      <nav>
        <ul className={style.menu}>
          {listSlice.map(({ id, name }) => (
            <li key={id}>
              <NavLink 
                to={`/categories/${id}`} 
                className={({ isActive }) => isActive ? style.active : ''}
              >
                {name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className={style.footer}>
        <a href='/help' target='_blank' className={style.link}>HELP</a>
        <a href='/terms' target='_blank' className={style.link} style={{ textDecoration: "underline" }}>Terms & Conditions</a>
      </div>
    </div>
  )
}

export default Sidebar
