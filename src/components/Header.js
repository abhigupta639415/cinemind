import React, { useState } from "react";
import { signOut } from "firebase/auth";
import { auth } from "../utility/firebase.js";
import { useNavigate } from "react-router-dom";
import { toggleGptSearch } from "../utility/gptSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { SUPPORT_LANG } from "../utility/constant.js";
import { changeLanguage } from "../utility/configSlice.js";
import Language from "../utility/Language.js";

const UserAvatarFallback = ({ label }) => {
  const initial = (label || "U").trim().charAt(0).toUpperCase();
  return (
    <div
      aria-label="User avatar"
      title={label || "User"}
      className="w-7 h-7 md:w-8 md:h-8 rounded-md bg-gradient-to-br from-red-600 to-orange-500 border border-white/20 flex items-center justify-center text-white text-xs sm:text-sm font-bold shadow flex-shrink-0 select-none"
    >
      {initial}
    </div>
  );
};

const Header = () => {
  const dispatch = useDispatch();
  const user = auth.currentUser;
  const navigate = useNavigate();
  const [avatarError, setAvatarError] = useState(false);

  const showGptSearch = useSelector((store) => store.gpt.ShowgptSearch);
  const currentLang = useSelector((store) => store.config.lang) || "en";
  const t = Language[currentLang] || Language.en;

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate("/");
      })
      .catch(() => {
        navigate("/error");
      });
  };

  const handleGptSearch = () => {
    dispatch(toggleGptSearch());
  };

  const handleLanguage = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  const showPhoto = Boolean(user?.photoURL) && !avatarError;

  return (
    <header className="w-full absolute top-0 left-0 bg-gradient-to-b from-black/95 via-black/65 to-transparent z-20 px-4 sm:px-6 md:px-8 py-3 md:py-4 flex flex-wrap items-center justify-between gap-y-2 gap-x-3">
      {/* CineMind Logo */}
      <img
        src="/logo.svg"
        alt="CineMind"
        className="w-28 sm:w-32 md:w-40 h-auto flex-shrink-0 object-contain"
      />

      {/* Right side controls — only shown when logged in */}
      {user && (
        <div className="flex flex-wrap items-center gap-2 md:gap-3 justify-end flex-1 min-w-0">
          {/* Language selector — only visible in GPT search mode */}
          {showGptSearch && (
            <select
              aria-label="Language selector"
              value={currentLang}
              className="bg-zinc-900/90 text-white text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1.5 rounded-md border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500"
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
            className="bg-red-600 px-2.5 py-1 sm:px-3.5 sm:py-1.5 md:px-4 md:py-2 rounded-md text-white text-xs sm:text-sm font-semibold hover:bg-red-700 transition-colors whitespace-nowrap shadow"
          >
            {showGptSearch ? t.homepage : t.gptSearchToggle}
          </button>

          {/* User email — truncated on small screens */}
          <span
            className="text-white text-xs sm:text-sm font-medium hidden sm:block max-w-[130px] md:max-w-[200px] truncate"
            title={user.email}
          >
            {user.email}
          </span>

          {/* User avatar with graceful fallback */}
          {showPhoto ? (
            <img
              src={user.photoURL}
              alt={user.displayName || user.email || "User"}
              onError={() => setAvatarError(true)}
              className="w-7 h-7 md:w-8 md:h-8 rounded-md object-cover border border-white/20 flex-shrink-0"
            />
          ) : (
            <UserAvatarFallback label={user.displayName || user.email} />
          )}

          {/* Sign Out button */}
          <button
            onClick={handleSignOut}
            className="bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-600 px-2.5 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded-md text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            {t.signOut}
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
