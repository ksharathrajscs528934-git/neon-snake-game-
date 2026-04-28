import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 15 },
  { x: 10, y: 16 },
  { x: 10, y: 17 }
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEEDS = { FAST: 100, NORMAL: 150 };

interface Point { x: number; y: number }

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 10, y: 5 }); // initial food
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameOver) return;
    
    // Prevent default scrolling for arrow keys
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }

    if (e.key === ' ' || e.key === 'Escape') {
      setIsPaused(p => !p);
      return;
    }

    const { x, y } = directionRef.current;
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
        if (y !== 1) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
        if (y !== -1) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
        if (x !== 1) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
        if (x !== -1) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prev => {
        const newHead = {
          x: prev[0].x + directionRef.current.x,
          y: prev[0].y + directionRef.current.y
        };

        // Wall collision
        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE
        ) {
          handleGameOver();
          return prev;
        }

        // Self collision
        if (prev.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          handleGameOver();
          return prev;
        }

        const newSnake = [newHead, ...prev];

        // Food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = score > 100 ? SPEEDS.FAST : SPEEDS.NORMAL;
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [isPaused, gameOver, food, score]);

  const handleGameOver = () => {
    setGameOver(true);
    setHighScore(h => Math.max(h, score));
  };

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full relative">
      
      <div className="absolute top-[-70px] right-2 flex gap-8 z-20">
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-widest text-purple-400 font-bold mb-1">Current Score</p>
          <p className="text-3xl font-mono leading-none">{String(score).padStart(5, '0')}</p>
        </div>
        <div className="text-right border-l border-white/10 pl-8">
          <p className="text-[10px] uppercase tracking-widest text-cyan-400 font-bold mb-1">High Score</p>
          <p className="text-3xl font-mono leading-none opacity-50">{String(highScore).padStart(5, '0')}</p>
        </div>
      </div>

      <div className="flex-1 bg-black rounded-3xl border-4 border-white/10 relative overflow-hidden flex items-center justify-center shadow-inner w-full max-h-[85vh] aspect-square max-w-[600px] mx-auto group">
        
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '25px 25px' }} />
        
        {/* Game Board Simulation */}
        <div className="w-full h-full max-w-[85%] max-h-[85%] relative border border-white/5 grid z-10"
             style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}>
        
          {/* Draw Snake */}
          {snake.map((segment, i) => {
            const isHead = i === 0;
            const bgClass = isHead ? "bg-cyan-400" : "bg-cyan-600";
            const shadowClass = isHead ? "shadow-[0_0_10px_#22d3ee]" : "shadow-[0_0_10px_#0891b2]";
            return (
              <div
                key={`snake-${i}`}
                className={`w-full h-full ${bgClass} ${shadowClass} rounded-sm transition-all duration-75`}
                style={{ gridColumnStart: segment.x + 1, gridRowStart: segment.y + 1, opacity: i === 0 ? 1 : Math.max(0.4, 0.8 - (i * 0.02)) }}
              />
            );
          })}

          {/* Draw Food */}
          <div
            className="w-full h-full bg-purple-500 shadow-[0_0_15px_#a855f7] rounded-full animate-pulse transition-all duration-300"
            style={{ gridColumnStart: food.x + 1, gridRowStart: food.y + 1, transform: 'scale(0.8)' }}
          />

          {/* Overlays */}
          {(isPaused || gameOver) && (
            <div className="absolute inset-[-10px] z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl">
              {gameOver ? (
                <>
                  <h2 className="text-4xl font-black italic uppercase text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300 mb-2">Game Over</h2>
                  <p className="font-mono text-white/60 mb-8 tracking-widest uppercase text-sm">Final Score: {score}</p>
                  <button
                    onClick={resetGame}
                    className="flex items-center gap-2 px-6 py-3 bg-purple-500/20 border border-purple-500/50 rounded-lg text-purple-300 font-bold uppercase tracking-wider hover:bg-purple-500/30 transition-all shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                  >
                    <RotateCcw size={20} /> Play Again
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 px-8 py-3 bg-cyan-500/10 border border-cyan-500/50 rounded-lg text-cyan-400 font-bold uppercase tracking-wider hover:bg-cyan-500/20 transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                  >
                    <Play size={20} /> Start Game
                  </button>
                  <div className="mt-8 flex gap-4 text-[10px] font-mono text-white/30 uppercase tracking-widest">
                    <span>[W A S D] to move</span>
                    <span>•</span>
                    <span>[SPACE] pause</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Overlay Scanlines Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-10 z-0" style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%' }} />

        {/* Game Label */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center z-10 pointer-events-none">
          <span className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/40 tracking-[0.3em] uppercase">Game Engine Active</span>
        </div>
      </div>
      
    </div>
  );
}
