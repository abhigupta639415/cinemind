import React from 'react'
import VideoBackground from './VideoBackground'
import VideoTitle from './VideoTitle'
import { useSelector } from 'react-redux'

const MainComponent = () => {
    const movies = useSelector((state) => state.movies?.addNowPlayingMovies) ;
    if(!movies) return ;
    const mainMovie = movies[0] ;
    console.log(mainMovie) ;
    const {title, overview, id} = mainMovie ;

  return (
    // relative + overflow-hidden ensures the video and overlay are contained
    // aspect-video gives the hero a proper proportional height on all screens
    <div className='relative w-full overflow-hidden aspect-video'>
        <VideoTitle title={title} overview={overview}/>
        <VideoBackground id={id}/>
    </div>
  )
}

export default MainComponent