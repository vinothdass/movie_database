import {Switch, Route} from 'react-router-dom'
import Header from './components/Header'
import PopularMovies from './components/PopularMovies'
import TopRatedMovies from './components/TopRatedMovies'
import UpcomingMovies from './components/UpcomingMovies'
import './App.css'

const App = () => {
  return (
    <div>
      <Header />
      <Switch>
        <Route exact path="/" component={PopularMovies} />
        <Route exact path="/top-rated" component={TopRatedMovies} />
        <Route exact path="/upcoming" component={UpcomingMovies} />
      </Switch>
    </div>
  )
}

export default App
