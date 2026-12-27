import React, {useState,useEffect} from 'react'
import "./App.css";
import mockMovies from "./data/mockMovies"
import MovieCard from './Components/MovieCard';
import MovieModal from './Components/MovieModal';
import Header from './Components/Header';
const MOVIES_INITIAL = 20;
const MOVIES_PER_LOAD = 10;
const App = () => {
  const[movies,setMovies]=useState([]);
  const[visibleCount,setVisibleCount]=useState(MOVIES_INITIAL);
  const[modalMovies,setModalMovies]=useState(null);
  const[searchTerm,setSearchTerm]=useState("")
  const[sortYear,setSortYear]=useState(null)
  const[darkMode,setDarkMode]=useState(false);
console.log(searchTerm)
  useEffect(()=>{
    setMovies(mockMovies);

  },[]);

const handleMoreMovies=()=>{
  setVisibleCount((prev)=> prev + MOVIES_PER_LOAD);
};
const filteredMovies=movies.filter((movie)=>movie.title.toLowerCase().includes(searchTerm.toLowerCase()))
if(sortYear ==='asc'){
  filteredMovies.sort((a,b)=>a.year-b.year);
}else if(sortYear==='desc'){
  filteredMovies.sort((a,b)=>b.year-a.year);
}
const displayedMovies = filteredMovies.slice(0,visibleCount);
  return (
    <div className={darkMode ? "app dark" : "app"} >
      <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} sortYear={sortYear} setSortYear={setSortYear} darkMode={darkMode} setDarkMode={setDarkMode}/>
      <div className="movie-list" >
        {
          displayedMovies.map((movie)=>(
            <MovieCard key={movie.id} movie={movie} openModel ={setModalMovies}/>
          ))
        }
      </div>
      {
        visibleCount<movies.length &&(
          <div className="load-more-container">
            <button onClick={handleMoreMovies} className ="load-more-btn">show more</button>
          </div>
        )
      }
      {
        modalMovies && (
          <MovieModal movie={modalMovies} closeModal={()=>setModalMovies(null)}/>

        )
      }
    </div>
  )
}

export default App