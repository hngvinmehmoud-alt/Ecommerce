import React, { useEffect } from 'react'
import { FaSearch } from "react-icons/fa";
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function SearchBox() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([])
  const navigate = useNavigate();
  const location =useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm) {
      navigate(`search?q= ${encodeURIComponent(searchTerm.trim())}`)

    }
    setSuggestions([])

  }

  useEffect(() => {
    const fetchSuggestion = async () => {
      if (!searchTerm.trim()) {
        setSuggestions([])
        return
      }
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm}`
        )
        const data = await res.json();
        setSuggestions(data.products.slice(0, 5) || [])
      } catch (error) {
        console.error("THIS IS ERROR")
        setSuggestions([])
      }
    }
    const debonuce = setTimeout(() => {
      fetchSuggestion();
    }, 300)
    return () => clearTimeout();
  }, [searchTerm])
  console.log(suggestions)

  useEffect(()=>{
    setSearchTerm("");
    setSuggestions([])
  },[location])

  return (
    <div className="searchBox-container">
      <form onSubmit={handleSubmit} className="search_box">
        <input 
        type="text" 
        name="search" 
        id="search" 
        placeholder="search for product"
        autoComplete='off'
         onChange={(e) => setSearchTerm(e.target.value)} />
        <button><FaSearch /></button>


      </form>
      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((item) => (
            <Link to={`/products/${item.id}`}>
            <li key={item.id}><img src={item.images[0]} /> <span>{item.title}</span></li>
            </Link>
          ))
          }
        </ul>
      )}
    </div>
  )
}

export default SearchBox