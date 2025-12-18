import React from 'react';

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-linear-to-r from-[#111111] via-[#181818] to-[#1f1f1f] border-b border-white/5 shadow-sm">
      <div>
        <p className="text-sm text-gray-400">Welcome back,</p>
        <h1 className="text-2xl font-semibold text-white leading-snug">
          Hello <span className="font-bold text-teal-400">Santosh</span> 👋
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* <div className="hidden sm:flex flex-col items-end">
          <span className="text-sm font-medium text-white">Santosh</span>
          <span className="text-xs text-gray-400">Developer</span>
        </div>

        <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white text-sm font-semibold shadow-md">
          S
        </div> */}

        <button className="text-sm sm:text-base px-4 py-2 rounded-full border border-teal-500 text-teal-300 hover:bg-teal-500/10 hover:border-teal-400 transition-colors">
          Log out
        </button>
      </div>
    </header>
  );
};

export default Header;
