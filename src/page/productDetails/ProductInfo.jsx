import React from 'react'
import toast from "react-hot-toast";
import { useNavigate} from "react-router-dom";
import { useContext} from 'react';
import { CartContext } from '../../components/context/CartContext';
import { FaStar ,FaStarHalfAlt,FaRegHeart,FaShare} from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";

function ProductInfo({Product}) {
     const navigate = useNavigate()
     const { cartItem , addToCart} =useContext(CartContext)
     const isInCart = cartItem.some(p => p.id === Product?.id);



    const  handleAddToCart = ()=>{
        addToCart(Product)
        toast.success(
            
            <div className="toast_wrapper">
               <img src={Product.images[0]} alt="" className="toast_img" />
               <div className="toast_content">
                 <strong>{Product.title}</strong><br></br>
                  added to Cart 
                  <div>
                  <button onClick={()=>navigate('/cart')} className="btn">view cart</button>
                  </div>
               </div>
            </div>
            ,
            {duration: 4000},
            
        )
    }

  return (
    <div className="details_item">
                    <h1 className='name'>{Product.title}</h1>
                    <div className='stars'>
                         <FaStar/>
                         <FaStar/>
                         <FaStar/>
                         <FaStarHalfAlt/>
                    </div>
                    <p className='price'>{Product.price}$</p>
                    <h5>avilability:<span>{Product.availabilityStatus}</span></h5>
                    
                    <p className='description'>{Product.description}$</p>
                    <h5 className='stock'><span>Hurry up!only {Product.stock} products left in stock</span></h5>
                    <button onClick={handleAddToCart} className={`btn ${isInCart ? 'in_cart' : ""} `}>
                       {isInCart ?"item in cart" : "Add to cart" }  <TiShoppingCart/>
                    </button>
                    <div className="icons">
                        <span><FaRegHeart/></span>
                         <span><FaShare/></span>
                        
                    </div>
                </div>
  )
}

export default ProductInfo