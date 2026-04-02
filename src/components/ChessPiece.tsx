import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Vector3 } from 'three';
import { RoundedBox, Cylinder, Sphere, Cone } from '@react-three/drei';
import { PieceType, PieceColor } from '../types';

interface ChessPieceProps {
  type: PieceType;
  color: PieceColor;
  position: [number, number, number];
  isSelected?: boolean;
  isLastMove?: boolean;
  isCheck?: boolean;
}

export const ChessPiece = ({ type, color, position, isSelected, isLastMove, isCheck }: ChessPieceProps) => {
  const meshRef = useRef<Mesh>(null);
  const targetPos = useMemo(() => new Vector3(...position), [position]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.position.lerp(targetPos, 0.1);
      
      if (isSelected) {
        meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 5) * 0.1 + 0.2;
      }
    }
  });

  const materialColor = color === 'w' ? '#f0f0f0' : '#333333';
  const emissiveColor = isSelected ? '#4ade80' : isCheck ? '#ef4444' : isLastMove ? '#3b82f6' : '#000000';
  const emissiveIntensity = isSelected || isCheck || isLastMove ? 0.5 : 0;

  const renderPiece = () => {
    switch (type) {
      case 'p': // Pawn
        return (
          <group>
            <Cylinder args={[0.3, 0.4, 0.6, 32]} position={[0, 0.3, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Cylinder>
            <Sphere args={[0.25, 32, 32]} position={[0, 0.7, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Sphere>
          </group>
        );
      case 'r': // Rook
        return (
          <RoundedBox args={[0.7, 1, 0.7]} radius={0.05} smoothness={4} position={[0, 0.5, 0]}>
            <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
          </RoundedBox>
        );
      case 'n': // Knight
        return (
          <group position={[0, 0.5, 0]}>
            <RoundedBox args={[0.5, 1, 0.5]} radius={0.1} position={[0, 0, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </RoundedBox>
            <RoundedBox args={[0.5, 0.4, 0.7]} radius={0.1} position={[0, 0.3, 0.2]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </RoundedBox>
          </group>
        );
      case 'b': // Bishop
        return (
          <group>
            <Cylinder args={[0.2, 0.4, 1, 32]} position={[0, 0.5, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Cylinder>
            <Sphere args={[0.25, 32, 32]} position={[0, 1.1, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Sphere>
          </group>
        );
      case 'q': // Queen
        return (
          <group>
            <Cylinder args={[0.3, 0.5, 1.2, 32]} position={[0, 0.6, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Cylinder>
            <Sphere args={[0.35, 32, 32]} position={[0, 1.3, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Sphere>
          </group>
        );
      case 'k': // King
        return (
          <group>
            <Cylinder args={[0.3, 0.5, 1.3, 32]} position={[0, 0.65, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </Cylinder>
            <RoundedBox args={[0.2, 0.6, 0.2]} radius={0.05} position={[0, 1.4, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </RoundedBox>
            <RoundedBox args={[0.5, 0.2, 0.2]} radius={0.05} position={[0, 1.5, 0]}>
              <meshStandardMaterial color={materialColor} emissive={emissiveColor} emissiveIntensity={emissiveIntensity} roughness={0.3} metalness={0.5} />
            </RoundedBox>
          </group>
        );
      default:
        return null;
    }
  };

  return (
    <group ref={meshRef} position={position}>
      {renderPiece()}
    </group>
  );
};
