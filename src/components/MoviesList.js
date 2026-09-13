import React from 'react'
import MoviesCard from './MoviesCard'

const MoviesList = ({ title, movies }) => {
    console.log(movies) ;
    if (!movies) return <p className='text-white px-4 py-2'>Loading...</p>;
  return (
    <div className='py-2 md:py-3'>
        {/* Responsive section title */}
        <h1 className='text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-2 px-3 sm:px-5 text-white'>
            {title}
        </h1>

        {/* Horizontal scroll container — only this row scrolls, not the page */}
        <div className='flex overflow-x-auto scrollbar-hide px-3 sm:px-5'>
            <div className='flex gap-2 sm:gap-3 py-2 flex-nowrap'>
                {movies.map((movie) => (
                    <MoviesCard key={movie.id} poster_path={movie?.poster_path} />
                ))}
            </div>
        </div>
    </div>
  )
}

export default MoviesList