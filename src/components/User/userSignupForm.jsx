import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import style from '../styles/User.module.css';

import CLOSE_ICON from '../../images/icons/close.png';
import { createUser } from '../../features/user/userSlice';

const UserSignupForm = ({ CloseForm, ChangeType }) => {
    const dispatch = useDispatch();

    const [values, setValues] = useState({
        email: "",
        name: "",
        password: "",
        avatar: ""
    });

    let handleChange = ({ target: { value, name } }) => { 
        setValues({ ...values, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const isEmpty = Object.values(values).some(val => val === "");

        if (isEmpty) return;

        dispatch(createUser(values));

        CloseForm();
    };

    return (
        <div className={style.wrapper}>
            <div onClick={CloseForm} className={style.close}>
                <img src={CLOSE_ICON} alt='close' />
            </div>
            <div className={style.title}>Sign up</div>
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
                <div className={style.link} onClick={() => {
                    ChangeType('login')
                }}>I already have an account</div>
                <button type='submit' className={style.submit}>
                    Create an account
                </button>
            </form>
        </div>
    );
};

export default UserSignupForm;
