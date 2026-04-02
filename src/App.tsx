import { useState, useCallback, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float } from '@react-three/drei';
import { Chess } from 'chess.js';
import confetti from 'canvas-confetti';

import { ChessBoard } from './components/ChessBoard';
import { ChessPiece } from './components/ChessPiece';
import { GameUI } from './components/GameUI';
import { GameState, PieceInfo } from './types';

export default function App() {
  const [game, setGame] = useState(new Chess());
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);

  const gameState: GameState = useMemo(() => ({
    fen: game.fen(),
    turn: game.turn(),
    isCheck: game.isCheck(),
    isCheckmate: game.isCheckmate(),
    isDraw: game.isDraw() || game.isStalemate() || game.isThreefoldRepetition(),
    winner: game.isCheckmate() ? (game.turn() === 'w' ? 'b' : 'w') : (game.isDraw() ? 'draw' : null),
    history: game.history(),
  }), [game]);

  useEffect(() => {
    if (gameState.isCheckmate) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: gameState.winner === 'w' ? ['#ffffff', '#cccccc'] : ['#333333', '#000000']
      });
    }
  }, [gameState.isCheckmate, gameState.winner]);

  const pieces = useMemo(() => {
    const result: PieceInfo[] = [];
    const board = game.board();
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const piece = board[rank][file];
        if (piece) {
          result.push({
            type: piece.type,
            color: piece.color,
            square: `${files[file]}${8 - rank}`,
          });
        }
      }
    }
    return result;
  }, [game]);

  const validMoves = useMemo(() => {
    if (!selectedSquare) return [];
    return game.moves({ square: selectedSquare as any, verbose: true }).map(m => m.to);
  }, [game, selectedSquare]);

  const handleSquareClick = useCallback((square: string) => {
    if (gameState.isCheckmate || gameState.isDraw) return;

    if (selectedSquare === square) {
      setSelectedSquare(null);
      return;
    }

    // If a piece is already selected, try to move
    if (selectedSquare) {
      try {
        const move = game.move({
          from: selectedSquare,
          to: square,
          promotion: 'q', // Always promote to queen for simplicity
        });

        if (move) {
          setGame(new Chess(game.fen()));
          setLastMove({ from: move.from, to: move.to });
          setSelectedSquare(null);
          return;
        }
      } catch (e) {
        // Invalid move
      }
    }

    // Select a piece if it belongs to the current turn
    const piece = game.get(square as any);
    if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
    } else {
      setSelectedSquare(null);
    }
  }, [game, selectedSquare, gameState]);

  const resetGame = () => {
    setGame(new Chess());
    setSelectedSquare(null);
    setLastMove(null);
  };

  const undoMove = () => {
    game.undo();
    setGame(new Chess(game.fen()));
    setSelectedSquare(null);
    const history = game.history({ verbose: true });
    if (history.length > 0) {
      const last = history[history.length - 1];
      setLastMove({ from: last.from, to: last.to });
    } else {
      setLastMove(null);
    }
  };

  const getPiecePosition = (square: string): [number, number, number] => {
    const file = square.charCodeAt(0) - 'a'.charCodeAt(0);
    const rank = parseInt(square[1]) - 1;
    return [file - 3.5, 0, 3.5 - rank];
  };

  return (
    <div className="w-full h-screen bg-[#0a0a0a] overflow-hidden">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 8, 10]} fov={45} />
        <OrbitControls 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2.1} 
          minDistance={5} 
          maxDistance={15}
          makeDefault
        />
        
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
          <group rotation={[0, 0, 0]}>
            <ChessBoard 
              onSquareClick={handleSquareClick} 
              selectedSquare={selectedSquare}
              validMoves={validMoves}
              lastMove={lastMove}
            />
            
            {pieces.map((piece, i) => {
              const isSelected = selectedSquare === piece.square;
              const isLastMove = lastMove?.to === piece.square || lastMove?.from === piece.square;
              const isCheck = piece.type === 'k' && piece.color === gameState.turn && gameState.isCheck;
              
              return (
                <ChessPiece
                  key={`${piece.square}-${piece.type}-${piece.color}`}
                  type={piece.type}
                  color={piece.color}
                  position={getPiecePosition(piece.square)}
                  isSelected={isSelected}
                  isLastMove={isLastMove}
                  isCheck={isCheck}
                />
              );
            })}
          </group>
        </Float>

        <ContactShadows position={[0, -0.5, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
      </Canvas>

      <GameUI 
        gameState={gameState} 
        onReset={resetGame} 
        onUndo={undoMove} 
      />
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
