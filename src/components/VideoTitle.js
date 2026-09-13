import React from 'react'

const VideoTitle = ({ title , overview}) => {
  return (
    <div className='absolute inset-0 flex flex-col justify-end pb-[10%] sm:pb-[8%] md:pb-[6%] px-4 sm:px-8 md:px-12 bg-gradient-to-t from-black via-black/40 to-transparent w-full'>
        
        {/* Movie title — responsive font sizes */}
        <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 md:mb-3 text-white drop-shadow-lg leading-tight'>
            {title}
        </h1>

        {/* Overview — limited width on larger screens, truncated on mobile */}
        <p className='text-xs sm:text-sm md:text-base text-gray-200 w-full sm:w-4/5 md:w-3/5 lg:w-1/2 mb-3 md:mb-4 line-clamp-3 md:line-clamp-none drop-shadow'>
            {overview}
        </p>

        {/* Action buttons */}
        <div className='flex flex-wrap gap-2 md:gap-3'>
            <button className='bg-red-600 px-4 py-2 md:px-6 md:py-3 rounded text-white text-sm md:text-base font-semibold hover:bg-red-700 transition-colors opacity-90'>
                ▶️ Play
            </button>
            <button className='bg-gray-600 px-4 py-2 md:px-6 md:py-3 rounded text-white text-sm md:text-base font-semibold hover:bg-gray-700 transition-colors opacity-90'>
                More Info
            </button>
        </div>
    </div>
  )
}

export default VideoTitle