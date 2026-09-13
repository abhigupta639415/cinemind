import React from 'react'
import { IMG_CDN_URL } from '../utility/constant'

const MoviesCard = ({ poster_path }) => {
  if(!poster_path) return null ;
  return (
    // Responsive card size: grows from small on mobile to large on desktop
    <div className='
      flex-shrink-0
      w-24 h-36
      sm:w-32 sm:h-48
      md:w-40 md:h-60
      lg:w-48 lg:h-72
      xl:w-56 xl:h-84
      rounded-md overflow-hidden
      border border-white/10
      cursor-pointer
      transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]
      hover:scale-105 hover:shadow-xl hover:border-white/30 hover:z-10 hover:relative
    '>
        <img
          src={IMG_CDN_URL + poster_path}
          alt="movie-poster"
          className='w-full h-full object-cover'
        />
    </div>
  )
}

export default MoviesCard