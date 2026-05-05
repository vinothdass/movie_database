import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => {
  const {poster_path, title, vote_average} = movie
  const imageUrl = `https://image.tmdb.org/t/p/w500${poster_path}`
  return (
    <li className="movie-detail-container">
      <img className="poster-image" src={imageUrl} />
      <div>
        <p>{title}</p>
        <p>{vote_average}</p>
        <button className="movie-btn" type="button">
          View Details
        </button>
      </div>
    </li>
  )
}

export default MovieCard
