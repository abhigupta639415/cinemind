import React, { useRef } from 'react'
import Language from '../utility/Language'
import { useDispatch, useSelector } from 'react-redux'
import client from "../utility/openai" 
import {API_OPTIONS} from "../utility/constant"
import {addGptMovies} from "../utility/gptSlice"

const GptSearchBar = () => {
    const dispatch = useDispatch() ;
    const language = useSelector(store => store.config.lang)
    const searchText = useRef(null)

    const searchMovies = async (movie) => {
        const data = await fetch(
            "https://api.themoviedb.org/3/search/movie?query="
            + movie +
            "&include_adult=false&language=en-US&page=1" ,
            API_OPTIONS
        )
        const json = await data.json() 
        return json.results ;
    }

    const handleGptSearch = async () => {
        console.log(searchText.current.value)
    
        const gptInfo = "Act as a Movies Recommendation system, suggest some movies for the query: "
            + searchText.current.value
            + " Only give me name of 5 movies,comma separated like: eg - Sholay, Gaddar, KGF, Dhurandar, Kalki"

        const gptResults = await client.chat.completions.create({  
            model: "openai/gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: gptInfo
                }
            ]
            
        });
        const gptMovies = gptResults.choices[0].message.content.split(",");
        console.log(gptMovies)
        const promiseArray = gptMovies.map((movie) => searchMovies(movie)) ;
        const tmdbResults = await Promise.all(promiseArray) ;

        dispatch(addGptMovies({ movieName: gptMovies, movieResults: tmdbResults }));
        console.log(tmdbResults)
    
    }

    return (
        // pt-20 clears the fixed header; responsive width grows with screen size
        <div className='pt-20 md:pt-24 flex justify-center px-4'>
            <form
                className='w-full max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl bg-black/80 rounded-xl shadow-lg overflow-hidden'
                onSubmit={(e) => e.preventDefault()}
            >
                {/* Stack vertically on mobile, side-by-side on sm+ */}
                <div className='flex flex-col sm:flex-row'>
                    <input
                        type="text"
                        ref={searchText}
                        placeholder={Language[language]?.gptPlaceholder}
                        className='flex-1 p-3 sm:p-4 text-sm sm:text-base text-black rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none focus:outline-none focus:ring-2 focus:ring-red-500 w-full'
                    />
                    <button
                        type='submit'
                        className='bg-red-700 text-white px-5 py-3 sm:py-4 text-sm sm:text-base font-semibold hover:bg-red-800 transition-colors rounded-b-xl sm:rounded-r-xl sm:rounded-bl-none whitespace-nowrap w-full sm:w-auto'
                        onClick={handleGptSearch}
                    >
                        {Language[language]?.search}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default GptSearchBar ;