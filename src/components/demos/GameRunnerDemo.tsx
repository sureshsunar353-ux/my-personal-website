import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Volume2, VolumeX, Trophy } from 'lucide-react';

export const GameRunnerDemo: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameover'>('idle');
  const [score, setScore] = useState(0);
  const [coins, setCoins] = useState(0);
  const [highScore, setHighScore] = useState(120);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const gameLoopRef = useRef<number | null>(null);
  const playerRef = useRef({
    x: 50,
    y: 180,
    width: 28,
    height: 36,
    vy: 0,
    isGrounded: true,
    jumpPower: -11,
    gravity: 0.55
  });

  const obstaclesRef = useRef<{ x: number; y: number; width: number; height: number; speed: number }[]>([]);
  const coinsRef = useRef<{ x: number; y: number; size: number; collected: boolean }[]>([]);
  const frameCountRef = useRef(0);

  const playBeep = (freq: number) => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {
      // AudioContext may be restricted by browser policy
    }
  };

  const jump = () => {
    if (gameState === 'idle' || gameState === 'gameover') {
      startGame();
      return;
    }
    const player = playerRef.current;
    if (player.isGrounded) {
      player.vy = player.jumpPower;
      player.isGrounded = false;
      playBeep(440);
    }
  };

  const startGame = () => {
    playerRef.current.y = 180;
    playerRef.current.vy = 0;
    playerRef.current.isGrounded = true;
    obstaclesRef.current = [];
    coinsRef.current = [];
    frameCountRef.current = 0;
    setScore(0);
    setCoins(0);
    setGameState('playing');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, soundEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const groundY = 220;

    const updateAndDraw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
      skyGrad.addColorStop(0, '#0b1938');
      skyGrad.addColorStop(1, '#172554');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, canvas.width, groundY);

      // Distant stars / neon grid
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      for (let i = 0; i < 15; i++) {
        const starX = (i * 45 + frameCountRef.current * 0.2) % canvas.width;
        ctx.fillRect(starX, 20 + (i * 12) % 100, 2, 2);
      }

      // Ground
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);
      // Ground neon line
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.stroke();

      if (gameState === 'playing') {
        frameCountRef.current++;
        setScore((prev) => prev + 1);

        const player = playerRef.current;
        player.vy += player.gravity;
        player.y += player.vy;

        if (player.y >= groundY - player.height) {
          player.y = groundY - player.height;
          player.vy = 0;
          player.isGrounded = true;
        }

        // Spawn obstacles
        if (frameCountRef.current % 110 === 0) {
          obstaclesRef.current.push({
            x: canvas.width,
            y: groundY - 30,
            width: 22,
            height: 30,
            speed: 4.5
          });
        }

        // Spawn coins
        if (frameCountRef.current % 70 === 0) {
          coinsRef.current.push({
            x: canvas.width,
            y: groundY - 50 - Math.random() * 40,
            size: 10,
            collected: false
          });
        }

        // Update obstacles
        for (let i = obstaclesRef.current.length - 1; i >= 0; i--) {
          const obs = obstaclesRef.current[i];
          obs.x -= obs.speed;

          // Collision detection
          if (
            player.x < obs.x + obs.width &&
            player.x + player.width > obs.x &&
            player.y < obs.y + obs.height &&
            player.y + player.height > obs.y
          ) {
            setGameState('gameover');
            playBeep(180);
            setHighScore((prev) => Math.max(prev, score));
            return;
          }

          if (obs.x + obs.width < 0) {
            obstaclesRef.current.splice(i, 1);
          }
        }

        // Update coins
        for (let i = coinsRef.current.length - 1; i >= 0; i--) {
          const coin = coinsRef.current[i];
          coin.x -= 4.5;

          if (
            !coin.collected &&
            player.x < coin.x + coin.size * 2 &&
            player.x + player.width > coin.x &&
            player.y < coin.y + coin.size * 2 &&
            player.y + player.height > coin.y
          ) {
            coin.collected = true;
            setCoins((c) => c + 1);
            setScore((s) => s + 50);
            playBeep(880);
          }

          if (coin.x < -20 || coin.collected) {
            coinsRef.current.splice(i, 1);
          }
        }
      }

      // Draw Coins
      coinsRef.current.forEach((coin) => {
        ctx.fillStyle = '#facc15';
        ctx.shadowColor = '#eab308';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(coin.x, coin.y, coin.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw Obstacles (Cyber Spikes/Barriers)
      obstaclesRef.current.forEach((obs) => {
        ctx.fillStyle = '#f43f5e';
        ctx.shadowColor = '#f43f5e';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.moveTo(obs.x + obs.width / 2, obs.y);
        ctx.lineTo(obs.x + obs.width, obs.y + obs.height);
        ctx.lineTo(obs.x, obs.y + obs.height);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Draw Player (Cyber Runner Hero)
      const p = playerRef.current;
      ctx.fillStyle = '#38bdf8';
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 12;

      // Body
      ctx.fillRect(p.x, p.y, p.width, p.height);

      // Visor / eyes
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(p.x + p.width - 10, p.y + 6, 8, 5);

      // Backpack / thruster trail
      ctx.fillStyle = '#818cf8';
      ctx.fillRect(p.x - 4, p.y + 10, 5, 16);
      ctx.shadowBlur = 0;

      // Thruster flame if jumping
      if (!p.isGrounded) {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(p.x + 4, p.y + p.height);
        ctx.lineTo(p.x + 14, p.y + p.height + 10);
        ctx.lineTo(p.x + 24, p.y + p.height);
        ctx.fill();
      }

      gameLoopRef.current = requestAnimationFrame(updateAndDraw);
    };

    gameLoopRef.current = requestAnimationFrame(updateAndDraw);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState, score, soundEnabled]);

  return (
    <div className="flex flex-col items-center w-full max-w-xl mx-auto bg-slate-900/90 rounded-2xl border border-cyan-500/30 p-4 shadow-xl">
      {/* HUD Header */}
      <div className="w-full flex items-center justify-between pb-3 border-b border-slate-800 text-xs text-slate-300">
        <div className="flex items-center gap-4">
          <span className="font-mono text-cyan-400 font-semibold">SCORE: {score}</span>
          <span className="font-mono text-yellow-400 font-semibold">🪙 COINS: {coins}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-amber-400 font-mono">
            <Trophy className="w-3.5 h-3.5" />
            <span>BEST: {highScore}</span>
          </div>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-1 hover:text-cyan-400 transition-colors"
            title="Toggle Audio"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative mt-3 w-full rounded-xl overflow-hidden border border-slate-800 bg-[#050914] cursor-pointer" onClick={jump}>
        <canvas
          ref={canvasRef}
          width={540}
          height={260}
          className="w-full h-auto block select-none"
        />

        {gameState === 'idle' && (
          <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center p-4 text-center backdrop-blur-xs">
            <h4 className="text-xl font-bold text-white mb-2">2D Cyber Platformer</h4>
            <p className="text-xs text-slate-300 mb-4 max-w-xs">
              Press <kbd className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-cyan-400">Space</kbd> or Click / Tap anywhere to Jump over obstacles!
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-cyan-500/25"
            >
              <Play className="w-4 h-4 fill-white" />
              Play Game
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center p-4 text-center backdrop-blur-xs">
            <h4 className="text-xl font-bold text-rose-400 mb-1">Game Over!</h4>
            <p className="text-sm font-mono text-slate-300 mb-3">Final Score: {score}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-sm font-semibold transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      <div className="w-full mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>Controls: <strong className="text-slate-200">Spacebar / Up Arrow / Click</strong> to jump</span>
        <span className="text-cyan-400 font-mono">Built with HTML5 Canvas & JS</span>
      </div>
    </div>
  );
};
