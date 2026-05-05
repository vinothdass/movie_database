import {Component} from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import './index.css'

const API_KEY = process.env.REACT_APP_API_KEY

const apiStatus = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}

class TopRatedMovies extends Component {
  state = {
    topRatedMoviesData: [],
    errMgs: '',
    apiStatusState: apiStatus.initial,
  }

  componentDidMount() {
    this.getTopRatedMovie()
  }

  getTopRatedMovie = async () => {
    this.setState({
      apiStatusState: apiStatus.loading,
    })
    const url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`
    const options = {
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      const movieList = data.results
      console.log('top rated', movieList)
      this.setState({
        topRatedMoviesData: movieList,
        apiStatusState: apiStatus.success,
      })
    } else {
      this.setState({
        errMgs: data.status_message,
        apiStatusState: apiStatus.failure,
      })
    }
  }

  loading = () => {
    return <Loader />
  }

  success = () => {
    const {topRatedMoviesData} = this.state
    return (
      <ul className='movie-list-container'>
        {topRatedMoviesData.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </ul>
    )
  }

  onRender = () => {
    const {apiStatusState} = this.state
    switch (apiStatusState) {
      case apiStatus.success:
        return this.success()
      case apiStatus.loading:
        return this.loading()
      default:
        return null
    }
  }

  render() {
    return (
      <div>
      <h1>movieDB</h1>
        <h1>Top Rated</h1>
        {this.onRender()}
      </div>
    )
  }
}

export default TopRatedMovies
