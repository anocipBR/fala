import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Shuffle, X, CheckCircle2, Flag, Settings, Plus, Minus, Trophy, History, Lock, User, Key } from 'lucide-react';

const CATEGORIES_LIST = [
  "Animais", "Frutas", "Países", "Cidades", "Marcas de Carro", 
  "Partes do Corpo", "Cores", "Profissões", "Verbos", "Objetos de Cozinha",
  "Nomes Próprios", "Filmes", "Bandas/Músicos", "Esportes", "Roupas",
  "Comida", "Bebidas", "Eletrônicos", "Coisas Geladas", "Coisas Redondas",
  "Personagens", "Palavrões (Opcional)", "Instrumentos", "Flores", "Insetos"
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// Componente de Login
const LoginScreen = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'Batalha Verbal' && password === 'Gu3rr@D3P@l@vr@$!') {
      onLoginSuccess();
    } else {
      setError('Credenciais inválidas. Tente novamente.');
      const form = document.getElementById('login-form');
      if(form) {
          form.classList.add('animate-shake');
          setTimeout(() => form.classList.remove('animate-shake'), 500);
      }
    }
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center p-6 bg-gray-900 text-white font-sans select-none">
      <div id="login-form" className="w-full max-w-sm bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
        <div className="flex justify-center mb-6">
            <div className="bg-blue-600/20 p-4 rounded-full">
                <Lock size={32} className="text-blue-500" />
            </div>
        </div>
        <h2 className="text-2xl font-bold text-center mb-6 text-white">Acesso Restrito</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Usuário</label>
            <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Digite seu usuário"
                />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Senha</label>
            <div className="relative">
                <Key size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    placeholder="Digite sua senha"
                />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl shadow-lg mt-2 transition-all active:scale-95"
          >
            Entrar
          </button>
        </form>
      </div>
      <style>{`
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.3s ease-in-out; }
      `}</style>
    </div>
  );
};

// Componente de Controle de Tempo
const TimeControl = ({ maxTime, setMaxTime }) => {
    const [localValue, setLocalValue] = useState(maxTime.toString());

    useEffect(() => {
        setLocalValue(maxTime.toString());
    }, [maxTime]);

    const handleInputChange = (e) => {
        const val = e.target.value;
        setLocalValue(val);
        const num = parseInt(val);
        if (!isNaN(num) && num > 0) {
            setMaxTime(num);
        }
    };

    const handleBlur = () => {
        const num = parseInt(localValue);
        if (isNaN(num) || num <= 0) {
            setLocalValue("10");
            setMaxTime(10);
        } else {
            setLocalValue(num.toString());
        }
    };

    return (
        <div className="flex items-center gap-2 bg-gray-700 p-2 rounded-xl w-full max-w-[200px]">
            <button 
                onClick={() => setMaxTime(prev => Math.max(5, prev - 1))}
                className="p-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-white transition-colors flex-shrink-0"
            >
                <Minus size={20} />
            </button>
            <input 
                type="number" 
                value={localValue}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className="w-full bg-transparent text-center font-bold text-xl text-white outline-none border-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button 
                onClick={() => setMaxTime(prev => prev + 1)}
                className="p-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-white transition-colors flex-shrink-0"
            >
                <Plus size={20} />
            </button>
        </div>
    );
};

// Modal de Configurações (Movido para fora para evitar re-montagem e perda de foco)
const SettingsModal = ({ show, onClose, maxTime, setMaxTime }) => {
    if (!show) return null;
    return (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-600 w-full max-w-xs text-center shadow-2xl">
                <h3 className="text-xl font-bold mb-4">Configurar Tempo</h3>
                <div className="flex justify-center mb-6">
                    <TimeControl maxTime={maxTime} setMaxTime={setMaxTime} />
                </div>
                <button 
                    onClick={onClose}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded-xl w-full"
                >
                    Pronto
                </button>
            </div>
        </div>
    );
};

export default function App() {
  const [gameState, setGameState] = useState('login'); 
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [maxTime, setMaxTime] = useState(10);
  const [category, setCategory] = useState("");
  const [availableLetters, setAvailableLetters] = useState([...ALPHABET]);
  const [timerKey, setTimerKey] = useState(0);
  
  const [playedCategories, setPlayedCategories] = useState([]);
  const [showSettings, setShowSettings] = useState(false);

  const timerRef = useRef(null);
  const audioCtxRef = useRef(null);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playSound = (type) => {
    if (!audioCtxRef.current) initAudio();
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    const currTime = ctx.currentTime;

    if (type === 'tick') {
      // Tique normal (Estilo bloco de madeira)
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(600, currTime);
      gainNode.gain.setValueAtTime(0.1, currTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, currTime + 0.05);
      oscillator.start();
      oscillator.stop(currTime + 0.1);
    } 
    else if (type === 'tick-warning') {
      // Tique de aviso (Mais agudo, começa a tensão)
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(800, currTime);
      gainNode.gain.setValueAtTime(0.15, currTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, currTime + 0.1);
      oscillator.start();
      oscillator.stop(currTime + 0.15);
    }
    else if (type === 'tick-critical') {
      // Tique crítico (Muito agudo e "irritante", final do tempo)
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(1000, currTime);
      gainNode.gain.setValueAtTime(0.15, currTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, currTime + 0.1);
      oscillator.start();
      oscillator.stop(currTime + 0.15);
    }
    else if (type === 'click') {
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(400, currTime);
      gainNode.gain.setValueAtTime(0.1, currTime);
      oscillator.start();
      oscillator.stop(currTime + 0.1);
    } else if (type === 'alarm') {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(200, currTime);
      oscillator.frequency.linearRampToValueAtTime(100, currTime + 0.5);
      gainNode.gain.setValueAtTime(0.3, currTime);
      gainNode.gain.linearRampToValueAtTime(0, currTime + 0.5);
      oscillator.start();
      oscillator.stop(currTime + 0.5);
    } else if (type === 'start') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, currTime);
      oscillator.frequency.linearRampToValueAtTime(880, currTime + 0.1);
      gainNode.gain.setValueAtTime(0.1, currTime);
      oscillator.start();
      oscillator.stop(currTime + 0.3);
    } else if (type === 'win') {
      const now = ctx.currentTime;
      [440, 554, 659, 880].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gn = ctx.createGain();
          osc.connect(gn);
          gn.connect(ctx.destination);
          osc.frequency.value = freq;
          gn.gain.setValueAtTime(0.1, now + i * 0.1);
          gn.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.5);
          osc.start(now + i * 0.1);
          osc.stop(now + i * 0.1 + 0.5);
      });
    }
  };

  // Timer Effect com sons para cada segundo
  useEffect(() => {
    if (timerRunning && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        const nextTime = timeLeft - 1;
        setTimeLeft(nextTime);
        
        // Toca som baseado no tempo restante (nextTime)
        if (nextTime > 0) {
            if (nextTime <= 5) {
                playSound('tick-critical');
            } else if (nextTime <= 10) {
                playSound('tick-warning');
            } else {
                playSound('tick');
            }
        }
      }, 1000);
    } else if (timeLeft === 0 && timerRunning) {
      handleTimeOut();
    }
    return () => clearTimeout(timerRef.current);
  }, [timerRunning, timeLeft, timerKey]);

  const handleTimeOut = () => {
    setTimerRunning(false);
    setGameState('gameover');
    playSound('alarm');
  };

  const handleGiveUp = () => {
    setTimerRunning(false);
    setGameState('gameover');
    playSound('alarm');
  };

  const goToSetup = () => {
    initAudio();
    if (gameState !== 'setup' && gameState !== 'won') {
        changeCategory();
    } else if (gameState === 'won') {
        changeCategory();
    }
    setGameState('setup');
  };

  const startRound = () => {
    if (category && !playedCategories.includes(category)) {
        setPlayedCategories(prev => [category, ...prev]);
    }
    setAvailableLetters([...ALPHABET]);
    setGameState('playing');
    setTimerRunning(false);
    setTimeLeft(maxTime);
    playSound('start');
  };

  const changeCategory = () => {
    const availableCats = CATEGORIES_LIST.filter(c => !playedCategories.includes(c));
    
    if (availableCats.length === 0) {
        setPlayedCategories([]);
        const randomCat = CATEGORIES_LIST[Math.floor(Math.random() * CATEGORIES_LIST.length)];
        setCategory(randomCat);
        return;
    }

    let newCat;
    do {
      newCat = availableCats[Math.floor(Math.random() * availableCats.length)];
    } while (newCat === category && availableCats.length > 1);
    
    setCategory(newCat);
  };

  const handleLetterClick = (letter) => {
    if (gameState !== 'playing') return;
    
    if (!timerRunning) setTimerRunning(true);

    if (availableLetters.includes(letter)) {
      playSound('click');
      const newLetters = availableLetters.filter(l => l !== letter);
      setAvailableLetters(newLetters);
      
      if (newLetters.length === 0) {
        setTimerRunning(false);
        setGameState('won');
        playSound('win');
      } else {
        resetTimer();
      }
    }
  };

  const resetTimer = () => {
    clearTimeout(timerRef.current);
    setTimeLeft(maxTime);
    setTimerRunning(true);
    setTimerKey(prev => prev + 1);
  };

  const togglePause = () => {
    if (gameState === 'playing') setTimerRunning(!timerRunning);
  };

  const returnToMenu = () => {
    setTimerRunning(false);
    setGameState('menu');
  };

  const styles = `
    @keyframes pulse-red { 0%, 100% { background-color: #ef4444; } 50% { background-color: #b91c1c; } }
    .timer-critical { animation: pulse-red 0.5s infinite; }
    .btn-press:active { transform: scale(0.95); }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: #1f2937; }
    ::-webkit-scrollbar-thumb { background: #4b5563; border-radius: 4px; }
  `;

  // 0. TELA DE LOGIN
  if (gameState === 'login') {
    return <LoginScreen onLoginSuccess={() => setGameState('menu')} />;
  }

  // 1. TELA DE MENU
  if (gameState === 'menu') {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center p-6 bg-gray-900 text-white font-sans select-none overflow-hidden relative">
        <style>{styles}</style>
        <h1 className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Tapple</h1>
        <p className="text-gray-400 mb-8">Edição Digital</p>

        <div className="w-full max-w-sm bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 flex flex-col items-center">
          <label className="block text-sm font-medium mb-4 text-gray-300">Tempo por rodada (segundos)</label>
          <TimeControl maxTime={maxTime} setMaxTime={setMaxTime} />
          <div className="h-6"></div>
          <button 
            onClick={goToSetup}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl text-xl shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2"
          >
            <Play className="w-6 h-6" /> Jogar
          </button>
        </div>
      </div>
    );
  }

  // 2. TELA DE SETUP (Categorias)
  if (gameState === 'setup') {
    return (
      <div className="h-screen w-full flex flex-col items-center p-6 bg-gray-900 text-white font-sans select-none relative">
        <SettingsModal show={showSettings} onClose={() => setShowSettings(false)} maxTime={maxTime} setMaxTime={setMaxTime} />
        
        {/* Header Setup */}
        <div className="w-full max-w-md flex justify-between items-center mb-6">
            <button onClick={returnToMenu} className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full">
                <X size={20} />
            </button>
            <button onClick={() => setShowSettings(true)} className="text-gray-400 hover:text-white p-2 bg-gray-800 rounded-full">
                <Settings size={20} />
            </button>
        </div>

        <div className="text-center w-full max-w-md flex-1 flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          <p className="text-gray-400 uppercase tracking-widest text-xs font-bold mb-2">PRÓXIMA RODADA</p>
          
          <div className="bg-gray-800 border-2 border-blue-500/30 p-6 rounded-3xl shadow-2xl mb-6 w-full flex items-center justify-center min-h-[120px]">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-white leading-tight">
              {category}
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full mb-8">
            <button 
              onClick={changeCategory}
              className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 rounded-xl shadow-lg flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
            >
              <Shuffle size={20} className="text-blue-400" />
              <span className="text-sm">Trocar</span>
            </button>

            <button 
              onClick={startRound}
              className="bg-green-600 hover:bg-green-500 text-white font-bold py-4 rounded-xl shadow-lg flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
            >
              <CheckCircle2 size={20} />
              <span className="text-sm">COMEÇAR</span>
            </button>
          </div>

          {/* Tabela de Histórico */}
          {playedCategories.length > 0 && (
            <div className="w-full bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 flex-1 max-h-[30vh] flex flex-col">
                <div className="flex items-center gap-2 mb-2 text-gray-400 pb-2 border-b border-gray-700">
                    <History size={16} />
                    <span className="text-xs font-bold uppercase">Histórico ({playedCategories.length})</span>
                </div>
                <div className="overflow-y-auto text-left space-y-2 pr-1 custom-scrollbar">
                    {playedCategories.map((cat, idx) => (
                        <div key={idx} className="text-sm text-gray-300 flex items-center gap-2">
                             <span className="w-4 h-4 rounded-full bg-gray-700 text-[10px] flex items-center justify-center text-gray-400">{playedCategories.length - idx}</span>
                             {cat}
                        </div>
                    ))}
                </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. TELA DE JOGO / GAME OVER / WIN
  return (
    <div className="h-screen w-full flex flex-col bg-gray-900 overflow-hidden relative text-white font-sans select-none">
      <style>{styles}</style>
      <SettingsModal show={showSettings} onClose={() => setShowSettings(false)} maxTime={maxTime} setMaxTime={setMaxTime} />
      
      {/* Header Compacto */}
      <div className="flex-none p-2 flex items-center justify-between bg-gray-800 border-b border-gray-700 z-10 shadow-sm">
        <button onClick={returnToMenu} className="p-2 text-gray-400 hover:bg-gray-700 rounded-lg">
          <X size={20} />
        </button>
        <h2 className="text-sm md:text-base font-bold text-center text-white truncate max-w-[50%] opacity-90">
          {category}
        </h2>
        <button onClick={() => setShowSettings(true)} className="p-2 text-gray-400 hover:bg-gray-700 rounded-lg">
           <Settings size={20} />
        </button>
      </div>

      {/* Timer Section */}
      <div className="flex-none flex justify-center py-2 relative">
         <div 
          className={`
            w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center border-4 shadow-lg cursor-pointer transition-all duration-200
            ${gameState === 'gameover' ? 'border-red-600 bg-red-900/50' : (gameState === 'won' ? 'border-yellow-500 bg-yellow-900/50' : (timeLeft <= 5 ? 'border-red-500 animate-pulse' : (timeLeft <= 10 ? 'border-orange-500' : 'border-green-500 bg-gray-800')))}
          `}
          onClick={() => {
              if (gameState === 'gameover' || gameState === 'won') goToSetup();
              else togglePause();
          }}
        >
          {gameState === 'gameover' ? (
            <span className="text-2xl font-bold text-red-400">FIM</span>
          ) : gameState === 'won' ? (
            <Trophy className="text-yellow-400 w-10 h-10" />
          ) : (
            <span className={`text-4xl font-mono font-bold ${timeLeft <= 5 ? 'text-red-400' : (timeLeft <= 10 ? 'text-orange-400' : 'text-white')}`}>
              {timeLeft}
            </span>
          )}
        </div>
        
        {/* Reset Manual */}
        {gameState === 'playing' && (
           <button 
            onClick={resetTimer}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-700/50 p-2 rounded-full text-white active:bg-gray-600 backdrop-blur-sm"
            title="Resetar Tempo"
          >
            <RotateCcw size={18} />
          </button>
        )}
      </div>

      {/* Grid Responsivo */}
      <div className="flex-1 p-2 w-full max-w-lg mx-auto overflow-y-auto flex flex-col justify-center">
        <div className="grid grid-cols-5 gap-2 content-center">
          {ALPHABET.map((letter) => {
            const isAvailable = availableLetters.includes(letter);
            return (
              <button
                key={letter}
                disabled={!isAvailable || gameState === 'gameover' || gameState === 'won'}
                onClick={() => handleLetterClick(letter)}
                className={`
                  h-10 md:h-12 rounded-lg font-bold text-xl md:text-2xl shadow-sm transition-all duration-100 btn-press flex items-center justify-center
                  ${isAvailable 
                    ? 'bg-blue-600 text-white border-b-2 border-blue-800 active:border-b-0 active:translate-y-0.5 touch-manipulation' 
                    : 'bg-gray-800/50 text-gray-600 border border-gray-700/50 opacity-40 cursor-not-allowed'
                  }
                `}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Botão de Desistir */}
      <div className="flex-none p-4 pb-6 flex justify-center">
        <button 
            onClick={handleGiveUp}
            disabled={gameState !== 'playing'}
            className={`
                flex items-center gap-2 px-5 py-2 rounded-full border transition-all
                ${gameState === 'playing' 
                    ? 'text-red-400 bg-red-900/10 border-red-500/30 hover:bg-red-900/30' 
                    : 'text-gray-600 bg-transparent border-gray-700 opacity-50 cursor-not-allowed'
                }
            `}
        >
            <Flag size={16} /> 
            <span className="text-sm font-medium">Desistir da Rodada</span>
        </button>
      </div>

      {/* Modal Game Over Overlay */}
      {gameState === 'gameover' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 animate-in fade-in zoom-in duration-300">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-2xl border border-red-500/50 text-center w-full max-w-sm">
            <h3 className="text-3xl font-bold text-red-500 mb-2">TEMPO ESGOTADO!</h3>
            <p className="text-gray-300 mb-6 text-sm">O jogador da vez foi eliminado.</p>
            
            <div className="space-y-3">
              <button 
                onClick={() => {
                    setGameState('playing');
                    resetTimer();
                }}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 rounded-xl border border-gray-600"
              >
                Continuar (Mesmas Letras)
              </button>
              <button 
                onClick={goToSetup}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-900/20"
              >
                Nova Rodada (Novo Tema)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal WIN Overlay */}
      {gameState === 'won' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 animate-in fade-in zoom-in duration-300">
          <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-yellow-500/50 text-center w-full max-w-sm">
            <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">Parabéns!!!</h3>
            <p className="text-white mb-8 text-lg leading-relaxed">Conseguiram terminar todas as letras.</p>
            
            <button 
              onClick={goToSetup}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 text-lg"
            >
              Iniciar outra rodada
            </button>
          </div>
        </div>
      )}
    </div>
  );
}