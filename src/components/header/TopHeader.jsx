import React, { useContext } from "react";
import { Link } from "react-router-dom";
import logo from '../../img/logo.png';

import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import './header.css'
import { CartContext } from "../context/CartContext";
import SearchBox from "./SearchBox";

function TopHeader(){

    const {cartItem,favorites} = useContext(CartContext)


    return(
      <div className="top_header">
        <div className="container">
            <Link className="logo" to='/'><img src={logo}/></Link>
            <SearchBox/>
            <div className="header_icons">
                <div className="icon">
                  <Link to='fav'>
                     <button><FaRegHeart/></button>
                    <span className="count">{favorites.length}</span>
                  </Link>
                    
                </div>
                <div className="icon">
                    <Link to='/cart'> 
                       <button><TiShoppingCart/></button>
                       <span className="count">{cartItem.length}</span>
                    </Link>
                    
                </div>

                 
            </div>
          
        </div>
      </div>
    )
}
export default TopHeader