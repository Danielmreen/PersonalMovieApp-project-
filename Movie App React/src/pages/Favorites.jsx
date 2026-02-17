import '../css/Favorites.css'
import { useMovieContext } from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'
function Favorites(){
  const {favorites}=useMovieContext();

  if(favorites){

    return (
    
      <div className="favorites">
        <div className="typewriter">
        <h2><p>Your Favorites </p></h2>
        </div>
    <div className="movies-grid">
    {favorites.map((movie)=>
    (<MovieCard movie={movie} key={movie.id}/>
     )) }
    </div> 
    </div>);
  }

  return (
  <div className="favorites-empty">
    <h2>No Favourite Movies Yet</h2>
    <p>Start adding movies to your favorites</p>
  </div>);

}

export default Favorites;