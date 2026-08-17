import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Product from '../../components/slideProducts/Product';
import './categoryPage.css'
import PageTransation from '../../components/PageTransation';
import SlideLoading from '../../components/slideProducts/SlideLoading';

function CategoryPage() {

    const {category} =useParams();
    console.log(category)
    const [categoryProducts,setCategoryProducts]= useState([])
    const [loading , setLoading] =useState(true)
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/category/${category}`)
        .then(res => res.json())
        .then(data => setCategoryProducts(data))
        .catch((error) => console.error(error))
        .finally(()=> setLoading(false))
    },[category])
    console.log(categoryProducts)
    
  return (
    <PageTransation>
    <div className="category_products">
        {loading ? <SlideLoading key={category} /> : (
             <div className="container">
            <div className="top_slide">
                    <h2>{category} : {categoryProducts.limit}</h2>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea, temporibus?</p>
            </div>
            <div className="products">
                {categoryProducts.products.map((item , index)=>(
                    <Product item={item} key={index}  /> 
                ))}
            </div>
        </div>
        )}
       
    </div>
    </PageTransation>
  )
}

export default CategoryPage