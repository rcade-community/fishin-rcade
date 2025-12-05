import { on } from '@rcade/plugin-input-classic';
import { 
    ACTION,
    PLAYER,
} from '../constants';
import type { 
    TCheckStartGame,
    TStartGame,
    EventPayload 
} from "../types";

export const checkStartGame: TCheckStartGame = (manageGameState) => {
    on(ACTION.PRESS, (event: unknown) => {
        startGame(event as EventPayload, manageGameState); 
    });
};

export const startGame: TStartGame = ({ button }, manageGameState) => {
    const newState = manageGameState({});
    const { fishInLake, gameStarted } = newState;
    if(gameStarted) return;
    if(fishInLake) return;
    if(button === PLAYER.ONE){
        console.log('Starting game...');
        manageGameState({ gameStarted: true });
        moveWaves();
    }
};

export const moveWaves = () => {
    const waves = document.querySelectorAll('.lakeWaves');
    waves.forEach((_, index) => {
        if (index % 2 === 0) {
            waves[index].classList.add('even')
        } else {
            waves[index].classList.add('odd')
        }
    });
};