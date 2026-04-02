import { Color } from 'three';

export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

export interface PieceInfo {
  type: PieceType;
  color: PieceColor;
  square: string;
}

export interface GameState {
  fen: string;
  turn: PieceColor;
  isCheck: boolean;
  isCheckmate: boolean;
  isDraw: boolean;
  winner: PieceColor | 'draw' | null;
  history: string[];
}
