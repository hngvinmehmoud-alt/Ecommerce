import React, { useState } from "react";
import { useEffect } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link,useLocation } from "react-router-dom";
import { LuUserPlus } from "react-icons/lu";
import { FaSignInAlt } from "react-icons/fa";
import './header.css'

const NavLinks=[
   {title:"Home" , link:"/"},
   {title:"About" , link:"/about"},
   {title:"Accessories" , link:"/accessories"},
   {title:"Blog" , link:"/blog"},
   {title:"Contact" , link:"/contact"},
   
]

function BtmHeader(){
   const Location = useLocation();
   const [categories,setCategories]=useState([])
   const [isCategoryOpen,setIsCategoryOpen]=useState(false)


   useEffect( () =>{
      setIsCategoryOpen(false)
   },[Location])
   
   useEffect(()=>{
      fetch('https://dummyjson.com/products/categories')
      .then(res => res.json())
      .then((data)=>{setCategories(data)});
   },[])
   
    return(
       <div className="btm_header">
         <div className="container">
            <nav className="nav">
               <div className="category_nav">
                  <div className="category_btn" onClick={()=>{setIsCategoryOpen(!isCategoryOpen)}}>
                     <IoMdMenu/>
                     <p>Browse category</p>
                     <IoMdArrowDropdown/>
                  </div>
                  <div className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}>
                     {categories.map((category)=>(
                        <Link key={category.slug} to={`category/${category.slug}`}>{category.name}</Link>
                     ))}
                  </div>
                 

               </div>
               <div className="nav_links">
                     {NavLinks.map((item)=>(
                        <li key={item.link} className={Location.pathname == item.link ? "active" : ""}><Link to={item.link}> {item.title }  </Link></li>
                        
                        ))}
               </div>
            </nav>
            <div className="sign_rgs_icon">
               <Link to='/'><FaSignInAlt/></Link>
               <Link to='/'><LuUserPlus/></Link>
            </div>
         </div>
       </div>
    )
}
export default BtmHeader