import { EVENTYPE } from "../constants";
import type { EventPayload } from "./event";

export interface TState {
    gameStarted: boolean;
    fishInLake: boolean;
};

export type TManageGameState = (newStatex: Partial<TState>) => TState;
export type TCheckStartGame = (manageGameState: TManageGameState) => void;
export type TStartGame = (event: EventPayload, manageGameState: TManageGameState) => void;
