import React from 'react'
import Header from './Header'
import { useState , useRef} from 'react'
import { checkValidation } from './validate.js'
import {signInWithEmailAndPassword , createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../utility/firebase.js' ;
import { useNavigate } from 'react-router-dom';
import { BG_URL } from '../utility/constant.js';

const Login = () => {
  const navigate = useNavigate() ;

  const [IsSignedIn , setIsSignedIn] = useState(true) ;
  const email = useRef(null);
  const password = useRef(null) ;
  const [errorMessage, setErrorMessage] = useState("") ;

  const handleButtomClick = () => {
    // validate the form data
    const message = checkValidation(email.current.value, password.current.value) ;
    setErrorMessage(message) ;
    if(message) return ;
    // if validation is successful, perform login or signup logic here
    if(!IsSignedIn){
      // perform signup logic here
      createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
      .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user) ;
    navigate('/browse') ;
    // ...
    })
    .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode + " " + errorMessage) ;
    // ..
  });

    }
    else{
      // perform login logic here
    signInWithEmailAndPassword(auth, email.current.value, password.current.value)
    .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    navigate('/browse') ;
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode + " " + errorMessage) ;
  });

    }


  }
  const toggleSignIn = ()=> {
    setIsSignedIn(!IsSignedIn) ;
  }

  return (
    <div className='relative min-h-screen'>

      {/* Full-viewport background image */}
      <div className='fixed inset-0 -z-10'>
        <img
          src={BG_URL}
          alt="Netflix Background"
          className='w-full h-full object-cover'
        />
        {/* Dark overlay for readability */}
        <div className='absolute inset-0 bg-black/60' />
      </div>

      {/* Header sits on top */}
      <Header />

      {/* Centered form container */}
      <div className='flex min-h-screen items-center justify-center px-4 py-24'>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-black bg-opacity-80 rounded-lg p-8 md:p-12 w-full max-w-xs sm:max-w-sm md:max-w-md text-white"
        >
          <h1 className='text-2xl md:text-3xl font-bold mb-4'>
            {IsSignedIn ? "Sign In" : "Sign Up"}
          </h1>

          {!IsSignedIn && (
            <input
              className='p-3 md:p-4 my-3 w-full bg-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-red-500'
              type='text'
              placeholder='Full Name'
            />
          )}

          <input
            ref={email}
            className='p-3 md:p-4 my-3 w-full bg-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-red-500'
            type="email"
            placeholder='Email Address'
          />
          <input
            ref={password}
            className='p-3 md:p-4 my-3 w-full bg-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-red-500'
            type="password"
            placeholder='Password'
          />

          <p className='text-red-400 text-sm min-h-[1.25rem]'>{errorMessage}</p>

          <button
            className='p-3 md:p-4 my-4 bg-red-700 w-full hover:bg-red-800 rounded-xl font-semibold text-base transition-colors'
            onClick={handleButtomClick}
          >
            {IsSignedIn ? "Login" : "Sign Up"}
          </button>

          <p className='text-sm text-gray-300 mt-2' onClick={toggleSignIn}>
            {IsSignedIn ? "New to ABHI-FLIX?" : "Already have an account?"}{' '}
            <span className='text-blue-400 cursor-pointer hover:underline'>
              {IsSignedIn ? "Sign up now" : "Log in now"}
            </span>
          </p>
        </form>
      </div>

    </div>
  )
}

export default Login