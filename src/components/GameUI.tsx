import { GameState } from '../types';
import { Trophy, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GameUIProps {
  gameState: GameState;
  onReset: () => void;
  onUndo: () => void;
}

export const GameUI = ({ gameState, onReset, onUndo }: GameUIProps) => {
  const { turn, isCheck, isCheckmate, isDraw, winner, history } = gameState;

  return (
    <div className="fixed inset-0 pointer-events-none flex flex-col justify-between p-6 font-sans">
      {/* Top Bar */}
      <div className="flex justify-between items-start pointer-events-auto">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl">
          <h1 className="text-2xl font-bold text-white tracking-tight">Grandmaster 3D</h1>
          <div className="flex items-center gap-2 mt-1">
            <div className={`w-3 h-3 rounded-full ${turn === 'w' ? 'bg-white shadow-[0_0_8px_white]' : 'bg-gray-800 border border-white/30'}`} />
            <span className="text-white/80 text-sm font-medium">
              {turn === 'w' ? "White's Turn" : "Black's Turn"}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onUndo}
            className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all active:scale-95"
            title="Undo Move"
          >
            <RotateCcw size={20} />
          </button>
          <button
            onClick={onReset}
            className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white hover:bg-white/20 transition-all active:scale-95"
            title="Reset Game"
          >
            <RotateCcw size={20} className="rotate-180" />
          </button>
        </div>
      </div>

      {/* Status Messages */}
      <div className="flex flex-col items-center gap-4">
        <AnimatePresence>
          {isCheck && !isCheckmate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-500/80 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold shadow-lg border border-red-400"
            >
              CHECK!
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {(isCheckmate || isDraw) && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl text-center pointer-events-auto"
            >
              <Trophy className="mx-auto text-yellow-400 mb-4" size={48} />
              <h2 className="text-3xl font-bold text-white mb-2">
                {isCheckmate ? "Checkmate!" : "Draw!"}
              </h2>
              <p className="text-white/70 mb-6">
                {isCheckmate 
                  ? (winner === 'w' ? "White wins the match" : "Black wins the match")
                  : "The game ended in a draw"}
              </p>
              <button
                onClick={onReset}
                className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors active:scale-95"
              >
                Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* History / Bottom Bar */}
      <div className="flex justify-center pointer-events-auto">
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-2 rounded-2xl flex items-center gap-4 max-w-full overflow-hidden">
          <div className="flex gap-2 overflow-x-auto no-scrollbar px-2 py-1">
            {history.length === 0 ? (
              <span className="text-white/30 text-sm px-4">No moves yet</span>
            ) : (
              history.map((move, i) => (
                <div key={i} className="flex items-center gap-2 shrink-0">
                  <span className="text-white/30 text-xs">{Math.floor(i/2) + 1}.</span>
                  <span className={`px-2 py-1 rounded text-sm font-mono ${i % 2 === 0 ? 'text-white' : 'text-white/60'}`}>
                    {move}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
