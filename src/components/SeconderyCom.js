import React from 'react'
import MoviesList from './MoviesList'
import { useSelector } from 'react-redux'

const SeconderyCom = () => {
const movies = useSelector((state) => state.movies) ;

  return (
    <div className='bg-black'>
      {/* Responsive negative margin: less aggressive on small screens */}
      <div className='-mt-8 sm:-mt-16 md:-mt-24 lg:-mt-36 relative z-20 pb-8'>
        <MoviesList title={"Now Playing"} movies={movies.addNowPlayingMovies} />
        <MoviesList title={"Popular"} movies={movies.addNowPlayingMovies} />
        <MoviesList title={"Top Rated"} movies={movies.addNowPlayingMovies} />
        <MoviesList title={"Upcoming"} movies={movies.addNowPlayingMovies} />
        <MoviesList title={"Horror"} movies={movies.addNowPlayingMovies} />
        <MoviesList title={"Comedy"} movies={movies.addNowPlayingMovies} />
      </div>
    </div>
  )
}

export default SeconderyCom