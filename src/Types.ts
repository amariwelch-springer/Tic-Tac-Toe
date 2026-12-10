export type SquareValue = 'X' | 'O' | null;

export type ResultType = 'wins' | 'losses' | 'squashes';

export interface PlayerRecord {
  username: string;
  wins: number;
  losses: number;
  squashes: number;
}