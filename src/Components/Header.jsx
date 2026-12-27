import React from 'react'
import "./styles/Header.css"
const Header = ({searchTerm,setSearchTerm,sortYear,setSortYear,darkMode,setDarkMode}) => {
  return (
    <header>
      <div className="logo">
        <h1>Random movie</h1>
      </div>
      <div className="header-controls">
        <input type='text' placeholder='search for movies...' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
        <select value={sortYear  || ""} onChange={(e)=>setSortYear(e.target.value)}>
          <option value="">sort by year</option>
          <option value="asc">year ascending</option>
          <option value="desc">year descending</option>
        </select>
        <label >
          <input type='checkbox'checked={darkMode} onChange={()=>setDarkMode(!darkMode)}/>
          DarkMode
        </label>
      </div>
    </header>
  )
}

export default Header