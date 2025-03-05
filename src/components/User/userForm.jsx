const SIGN_UP = 'signup'

import React from 'react'

import { useSelector, useDispatch } from 'react-redux'
import UserSignupForm from './userSignupForm';

import style from '../styles/User.module.css'
import { changeFormType, toggleForm } from '../../features/user/userSlice';
import UserLoginForm from './userLoginForm';

const UserForm = () => {
    const dispatch = useDispatch()
    const { showForms, formType } = useSelector(({user}) => user);

    let CloseForm = () => {
        dispatch(toggleForm(false))
    }

    let ChangeType = (type) => dispatch(changeFormType(type))

  return (
    <>
        {showForms ? 
        <>
            <div className={style.overlay} onClick={CloseForm} />
            {formType === SIGN_UP ? 
                    <UserSignupForm ChangeType={ChangeType} CloseForm={CloseForm} /> 
                : 
                    <UserLoginForm ChangeType={ChangeType} CloseForm={CloseForm} />}
        </>
        : 
            <></>
        }
    </>
  )
}

export default UserForm
