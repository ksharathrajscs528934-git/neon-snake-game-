/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="relative h-screen w-screen flex flex-col overflow-hidden bg-[#050508] text-white font-sans p-6">
      
      {/* Background Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-cyan-900/20 blur-[120px] rounded-full" />
      </div>

      <header className="flex justify-between items-center mb-8 relative z-10 px-2 mt-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-cyan-400 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
            NeonSnake
          </h1>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="flex-1 relative z-10 w-full overflow-hidden flex justify-center items-center gap-6">
        <section className="flex-1 w-full h-full relative p-0 flex justify-center items-center pb-2">
          <SnakeGame />
        </section>
      </main>

      {/* Persistent Music Player below */}
      <footer className="relative z-20 w-full mt-6">
        <MusicPlayer />
      </footer>

    </div>
  );
}
