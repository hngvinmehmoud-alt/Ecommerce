import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaStar ,FaStarHalfAlt,FaCartArrowDown,FaRegHeart,FaShare} from "react-icons/fa";
import'./slideProduct.css'
import { CartContext } from "../context/CartContext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";


function Product({item}){
    const navigate = useNavigate()
    const {cartItem , addToCart,addToFav ,favorites,removeFromFavorites} =useContext(CartContext)
    

    const isInCart = cartItem.some(i => i.id === item.id )

    const  handleAddToCart = ()=>{
        addToCart(item)
        toast.success(
            
            <div className="toast_wrapper">
               <img src={item.images[0]} alt="" className="toast_img" />
               <div className="toast_content">
                 <strong>{item.title}</strong><br></br>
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
    const isInFav = favorites.some(i => i.id === item.id)
     const  handleAddToFavv = ()=>{
        if(isInFav){
            removeFromFavorites(item.id)
            toast.error(`${item.title}  removed from favorite successfully`) 
            
        }else{
          addToFav(item)
          toast.success(`${item.title}  added to favorite successfully`)
        }
        
    }
   


    return(
        <div  className={`product ${isInCart ? 'in_cart' : ''}  ${isInFav ? 'in_fav' : ''} ` }>
           <Link to={`/products/${item.id}`}>

            <span className="status_cart"><FaCheck/> in cart </span>

            <div className="img_product">
               <img src={item.images[0]}/>
            </div>
            <p className="name_product">{item.title} </p>
            <div className="stars">
                <FaStar/>
                <FaStar/>
                <FaStar/>
                <FaStarHalfAlt/>
            </div>
            <p className="price"><span>{item.price} $</span></p>
            </Link>
            <div className="icon_action">
                <span className="btn_addToCart" onClick={handleAddToCart}   ><FaCartArrowDown/></span>
                <span  className="btn_addToFav" onClick={handleAddToFavv} ><FaRegHeart /></span>
                <span><FaShare/></span>

            </div>
           
           
        </div>
    )
}

export default Product;