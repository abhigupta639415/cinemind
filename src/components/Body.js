import React, { lazy, Suspense } from 'react'
import Loader from './Loader'
import ChunkErrorBoundary from './ChunkErrorBoundary'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import { useEffect } from 'react';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from '../utility/firebase.js' ;
import { useDispatch } from 'react-redux';
import { addUser , removeUser } from '../utility/userSlice.js' ;

// Route-based code splitting: each page is downloaded only when its route is visited.
const Login = lazy(() => import(/* webpackChunkName: "login" */ './Login'));
const Browse = lazy(() => import(/* webpackChunkName: "browse" */ './Browse'));

const lazyPage = (page) => (
  <ChunkErrorBoundary>
    <Suspense fallback={<Loader />}>{page}</Suspense>
  </ChunkErrorBoundary>
);

// Created once, outside the component, so a re-render never rebuilds the router.
const appRouter = createBrowserRouter([
  { path: '/', element: lazyPage(<Login />) },
  { path: '/browse', element: lazyPage(<Browse />) },
]);

const Body = () => {
  
  const dispatch = useDispatch() ;

  useEffect(() => {
    // Check if the user is authenticated
    onAuthStateChanged(auth, (user) => {
  if (user) {
    const {uid, email, displayName} = user ;
    dispatch(addUser({uid, email, displayName})) ;
   
  } else {
    dispatch(removeUser()) ;
   
  }
}, []);


  })

  return (
      <div>
         <RouterProvider router={appRouter} />
      </div>
  )
}

export default Body