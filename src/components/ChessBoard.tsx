import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';

interface ChessBoardProps {
  onSquareClick: (square: string) => void;
  selectedSquare: string | null;
  validMoves: string[];
  lastMove: { from: string; to: string } | null;
}

export const ChessBoard = ({ onSquareClick, selectedSquare, validMoves, lastMove }: ChessBoardProps) => {
  const squares = useMemo(() => {
    const result = [];
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const squareName = `${files[file]}${rank + 1}`;
        const isLight = (rank + file) % 2 !== 0;
        result.push({
          name: squareName,
          x: file - 3.5,
          z: 3.5 - rank,
          isLight,
        });
      }
    }
    return result;
  }, []);

  return (
    <group>
      {/* Board Base */}
      <RoundedBox args={[9, 0.5, 9]} radius={0.1} position={[0, -0.26, 0]}>
        <meshStandardMaterial color="#2a1a0a" roughness={0.5} metalness={0.2} />
      </RoundedBox>

      {/* Squares */}
      {squares.map((sq) => {
        const isSelected = selectedSquare === sq.name;
        const isValidMove = validMoves.includes(sq.name);
        const isLastMove = lastMove?.from === sq.name || lastMove?.to === sq.name;

        let color = sq.isLight ? '#ebecd0' : '#779556';
        let emissive = '#000000';
        let emissiveIntensity = 0;

        if (isSelected) {
          emissive = '#4ade80';
          emissiveIntensity = 0.5;
        } else if (isValidMove) {
          emissive = '#facc15';
          emissiveIntensity = 0.3;
        } else if (isLastMove) {
          emissive = '#3b82f6';
          emissiveIntensity = 0.2;
        }

        return (
          <mesh
            key={sq.name}
            position={[sq.x, 0, sq.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSquareClick(sq.name);
            }}
          >
            <boxGeometry args={[1, 0.1, 1]} />
            <meshStandardMaterial 
              color={color} 
              emissive={emissive} 
              emissiveIntensity={emissiveIntensity}
              roughness={0.8}
            />
          </mesh>
        );
      })}
    </group>
  );
};
