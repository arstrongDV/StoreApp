import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import style from '../styles/Profile.module.css'
import { updateUser } from '../../features/user/userSlice';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../utils/routes';

const Profile = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector(({ user }) => user);
    const navigate = useNavigate();

    const [values, setValues] = useState({
        email: "",
        name: "",
        password: "",
        avatar: ""
    });

    useEffect(() => {
        if (!currentUser) return;
        setValues(currentUser);
      }, [currentUser]);

    let handleChange = ({ target: { value, name } }) => { 
        setValues({ ...values, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const isEmpty = Object.values(values).some(val => val === "");

        if (isEmpty) return;

        dispatch(updateUser(values));

        navigate(ROUTES.HOME)
    };

  return (
    <div className={style.profile}>
      {!currentUser ? <span>You need to logIn</span> : (
        <>
            <div className={style.title}>Profile</div>
            <form className={style.form} onSubmit={handleSubmit}>
                <div className={style.group}>
                    <input 
                        type='email' 
                        placeholder='Your email' 
                        name='email' 
                        value={values.email} 
                        autoComplete='off' 
                        onChange={handleChange} 
                        required
                    />
                    <input 
                        type='name'
                        placeholder='Your name' 
                        name='name' 
                        value={values.name} 
                        autoComplete='off' 
                        onChange={handleChange} 
                        required
                    />
                    <input 
                        type='password' 
                        placeholder='Your password' 
                        name='password' 
                        value={values.password}  
                        autoComplete='off' 
                        onChange={handleChange} 
                        required
                    />
                    <input 
                        type='avatar' 
                        placeholder='Your avatar' 
                        name='avatar' 
                        value={values.avatar} 
                        autoComplete='off' 
                        onChange={handleChange} 
                    />
                </div>
                <button type='submit' className={style.submit}>
                    Update
                </button>
            </form>
        </>
      )}
    </div>
  )
}

export default Profile
