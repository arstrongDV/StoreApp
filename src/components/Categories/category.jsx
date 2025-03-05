import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetProductsQuery } from '../../features/api/apiSlice';

import style from '../styles/Category.module.css'
import Products from '../Products/products';

const Category = () => {
    const { id } = useParams();
    const { list } = useSelector(({ categories }) => categories);

    const defaultValues = {
        title: "",
        price_min: 0,
        price_max: 0,
    };

    const defaultParams = {
        categoryId: id,
        ...defaultValues,
        limit: 5,
        offset: 0
    };

    const [isEnd, setEnd] = useState(false);
    const [cat, setCat] = useState("");
    const [values, setValues] = useState(defaultValues);
    const [params, setParams] = useState(defaultParams);
    const [items, setItems] = useState([]);

    useEffect(() => {
        if (!id) return;
        setParams({ ...defaultParams, categoryId: id });
        setItems([]); // Reset items when category changes
        setEnd(false); // Reset end flag
    }, [id]);

    // Call API after `params` is initialized
    const { data, isLoading, isSuccess } = useGetProductsQuery(params);

    useEffect(() => {
        if (!isSuccess || !data) return;
        
        if (data.length === 0) {
            setEnd(true); // No more items
        } else {
            setItems((prevItems) => [...prevItems, ...data]); // Append new items
        }
    }, [data, isSuccess]);

    useEffect(() => {
        if (!id || !list) return;
        const category = list.find((item) => item.id === Number(id));
        if (category) setCat(category.name);
    }, [list, id]);

    const handleTitleChange = ({ target: { value, name } }) => {
        setValues(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setParams(prev => ({
            ...prev,
            ...values,
            offset: 0
        }));
        setItems([]); // Clear previous items
        setEnd(false); // Reset end flag
    };

    const handleReset = () => {
        setValues(defaultValues);
        setParams({ ...defaultParams, categoryId: id });
        setItems([]);
        setEnd(false);
    };

    return (
        <section className={style.wrapper}>
            <h2 className={style.title}>{cat}</h2>
            <form className={style.filters} onSubmit={handleSubmit}>
                <div className={style.filter}>
                    <input 
                        type="text" 
                        name="title" 
                        onChange={handleTitleChange} 
                        placeholder='Product name...' 
                        value={values.title}
                    />
                </div>
                <div className={style.filter}>
                    <input 
                        type="number" 
                        name="price_min" 
                        onChange={handleTitleChange} 
                        placeholder='Min price' 
                        value={values.price_min}
                    />
                    <span>Price from</span>
                </div>
                <div className={style.filter}>
                    <input 
                        type="number" 
                        name="price_max" 
                        onChange={handleTitleChange} 
                        placeholder='Max price' 
                        value={values.price_max}
                    />
                    <span>Price to</span>
                </div>
                <button type='submit'>Apply Filters</button>
            </form>

            {isLoading ? (
                <div className={style.loading}>Loading...</div>
            ) : !isSuccess || items.length === 0 ? (
                <div className={style.back}>
                    <span>No results</span>
                    <button onClick={handleReset}>Reset</button>
                </div>
            ) : (
                <Products style={{ padding: 0 }} title="" products={items} amount={items.length} />
            )}

            {!isEnd && (
                <div className={style.more}>
                    <button onClick={() => { 
                        setParams(prev => ({
                            ...prev, 
                            offset: prev.offset + prev.limit
                        }));
                    }}>
                        See more...
                    </button>
                </div>
            )}
        </section>
    );
}

export default Category;
