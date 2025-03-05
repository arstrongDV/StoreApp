import React from 'react';
import style from '../styles/Alert.module.css';

const Alert = ({ title }) => {
  if (!title) return;

  return (
    <div className={style.alert}>
      <p>{title}</p>
    </div>
  );
};

export default Alert;
