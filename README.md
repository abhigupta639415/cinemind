# CineMind — AI-Powered Movie Discovery

An AI-powered movie discovery and recommendation app built with **React**, **Tailwind CSS**, **Redux Toolkit**, **Firebase Authentication**, **TMDB API**, and **OpenAI / OpenRouter**.

## Features
- Header with responsive CineMind branding and language switcher (English / Hindi)
- Login & Sign Up authentication with Firebase and form validation (`useRef`)
- Redux store with `user`, `movies`, `gpt`, and `config` slices
- Sign Out flow and protected browse experience
- Dynamic movie catalog fetched from TMDB API (Now Playing, Popular, Top Rated, Upcoming, Horror, Comedy, Trending, Popular in India)
- Hero trailer background with YouTube embed and graceful backdrop fallback
- Movie Details & Trailer modal
- AI-powered GPT Search with curated default suggestions, clickable prompt chips, loading skeletons, empty/error states, and reset to suggestions.
- Code splitting with `React.lazy` and `Suspense`: the Login and Browse pages, AI search and the movie details modal load on demand

## Tech Stack
- React & React Router
- Tailwind CSS
- Redux Toolkit
- Firebase Auth
- TMDB API
- OpenAI / OpenRouter API
