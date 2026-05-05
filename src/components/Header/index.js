import {Component} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

const API_KEY = process.env.REACT_APP_API_KEY

class Header extends Component {
  state = {
    searchMovie: '',
    movieList: [],
  }

  onSearchMovie = e => {
    e.preventDefault()
    this.setState({
      searchMovie: e.target.value,
    })
  }

  getMovies = async () => {
    const {searchMovie} = this.state
    const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${searchMovie}&page=1`
    const options = {
      method: 'GET',
    }
    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      this.setState({
        movieList: data.results,
      })
    }
  }

  render() {
    const {searchMovie} = this.state
    return (
      <div className="header-main-container">
        <ul className="header-container">
          <li className="header-list">
            <Link to="/">
              <button className="header-btn">popular movies</button>
            </Link>
          </li>
          <li className="header-list">
            <Link to="/top-rated">
              <button className="header-btn">top rated movies</button>
            </Link>
          </li>
          <li className="header-list">
            <Link to="/upcoming">
              <button className="header-btn">upcoming movies</button>
            </Link>
          </li>
        </ul>
        <input
          className="search-element"
          onChange={this.onSearchMovie}
          type="search"
          value={searchMovie}
        />
        <button onClick={this.getMovies}>Search</button>
      </div>
    )
  }
}

export default Header
