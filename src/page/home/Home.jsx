import React, { useEffect, useState } from 'react';
import HeroSlider from '../../components/HeroSlider';
import './home.css'
import SlideProduct from '../../components/slideProducts/SlideProduct';
import SlideLoading from '../../components/slideProducts/SlideLoading';
import PageTransation from '../../components/PageTransation';



const categories=[
    "smartphones",
    "mobile-accessories",
    "laptops",
    "tablets",
    "sunglasses",
    "sports-accessories",
]

function Home(){
    const [products,setProducts]=useState({})
    const [loading,setLoading]=useState(true)

    useEffect(()=>{
        const fetchProducts =async ()=>{
            try{
                const results =await Promise.all(
                    categories.map(async(category)=>{
                        const res = await fetch(`https://dummyjson.com/products/category/${category}`)
                        const data = await res.json()
                        return { [category]: data.products}
                    })
                )
                const productsData= Object.assign({},...results)
                setProducts(productsData)
            }
            catch(error){
                console.error("error fetch", error)
            }
            finally{
                setLoading(false)
            }
                
            
            
        }
        fetchProducts()
    },[])

     console.log(products)



    return(
        <PageTransation>
        <div>
        <HeroSlider/>

        { loading ?  categories.map((category)=>( 
        <SlideLoading key={category} />  )) :
             categories.map((category)=>(
            <SlideProduct key={category} data={products[category]} title={category} /> ))
         }

        {/*  */}
        
       
        </div>
        </PageTransation>
    )
}
export default Home;