import React from 'react'
import { useSelector } from 'react-redux'
import MoviesList from './MoviesList';

const GptMoviesList = () => {
  const gpt = useSelector((store) => store.gpt);
  const {movieResults, movieName} = gpt ;
  if(!movieName) return null ;
  return (
    <div className='bg-black/80 text-white mt-6 mx-2 sm:mx-4 md:mx-6 rounded-xl pb-4 z-10'>
        {movieName.map((name, index) => (
            <MoviesList 
              key={name}
              title={name}
              movies={movieResults[index]}
            />
        ))}
    </div> 
  )
}

export default GptMoviesList