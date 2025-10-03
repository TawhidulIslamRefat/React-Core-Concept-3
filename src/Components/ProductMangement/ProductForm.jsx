import React, { useState } from 'react';

const ProductForm = ({handleAddProduct}) => {
    const [error,setError] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;
        if(name.length === 0){
            setError('Please Provide a product name');
            return;
        }else if(price.length === 0){
          setError('Please provide a price');
          return;
        }else if(price <= 0){
             setError('Price can not be negative');
             return;
        }else if(quantity.length === 0){
         setError('Please provide Product Quantity');
         return;
        }else if(quantity <= 0){
          setError('Quantity can not be Negative');
          return;
        }else{
            setError('');
        }
        const newProduct = {
            name,
            price,
            quantity
        }
        handleAddProduct(newProduct);
    }
    return (
        <div>
             <h1>
                Add Product
             </h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name='name' placeholder='Product Name' />
                <br />
                <input type="text" name='price' placeholder='Product Price' />
                <br />
                <input type="text" name='quantity' placeholder='Product Quantity' />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <h2 style={{color:'teal'}}><small>{error}</small></h2>
        </div>
    );
};

export default ProductForm;