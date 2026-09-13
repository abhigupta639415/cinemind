import React from 'react'
import { signOut } from "firebase/auth";
import { auth } from '../utility/firebase.js' ;
import { useNavigate } from 'react-router-dom';
import { toggleGptSearch } from '../utility/gptSlice.js';
import { useDispatch, useSelector } from 'react-redux';
import { SUPPORT_LANG } from '../utility/constant.js';
import { changeLanguage } from '../utility/configSlice.js';


const Header = () => {
  const dispatch = useDispatch() ;
  const user = auth.currentUser ;
  const navigate = useNavigate() ;
  const handleEvent = () => {
    // perform sign out logic here
    signOut(auth).then(() => {
      // Sign-out successful.
      navigate('/') ;
    }).catch((error) => {
      // An error happened.
      navigate('/error') ;
    });

  }

  const handleGptSearch = () => {
     dispatch(toggleGptSearch()) ;
  }
  const handleLanguage = (e) => {
    dispatch(changeLanguage(e.target.value)) 
  }
  const showgptSerarch = useSelector(store => store.gpt.ShowgptSearch) ;

  return (
    <div className="w-full absolute bg-gradient-to-b from-black/90 via-black/60 to-transparent z-20 px-4 sm:px-6 md:px-8 py-3 md:py-4 flex flex-wrap items-center justify-between gap-y-2">
      
      {/* Logo */}
      <img 
        src="/streamix-logo.svg"
        alt="Netflix Logo" 
        className='w-24 sm:w-28 md:w-32 flex-shrink-0' 
      />

      {/* Right side controls — only shown when logged in */}
      {user && (
        <div className='flex flex-wrap items-center gap-2 md:gap-3 justify-end flex-1 min-w-0'>

          {/* Language selector — only visible in GPT search mode */}
          {showgptSerarch && (
            <select
              className='bg-gray-800 text-white text-xs sm:text-sm p-1 sm:p-2 rounded-md border border-gray-600 focus:outline-none'
              onChange={handleLanguage}
            >
              {SUPPORT_LANG.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}

          {/* GPT Search toggle button */}
          <button
            onClick={handleGptSearch}
            className="bg-violet-700 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-md text-white text-xs sm:text-sm font-semibold hover:bg-violet-800 transition-colors whitespace-nowrap"
          >
            {showgptSerarch ? "Homepage" : "GPT Search"}
          </button>

          {/* User email — truncated on small screens */}
          <span
            className='text-white text-xs sm:text-sm font-medium hidden sm:block max-w-[130px] md:max-w-[200px] truncate'
            title={user.email}
          >
            {user.email}
          </span>

          {/* User avatar */}
          <img 
            src="data:image/png;base64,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"
            alt="User Icon" 
            className='w-7 h-7 md:w-8 md:h-8 rounded cursor-pointer flex-shrink-0' 
          />

          {/* Sign Out button */}
          <button
            onClick={handleEvent}
            className='bg-red-600 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded text-white text-xs sm:text-sm font-semibold hover:bg-red-700 transition-colors whitespace-nowrap'
          >
            Sign Out
          </button>
        </div>
      )}

    </div>
  )
}

export default Header