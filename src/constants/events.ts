export enum PLAYER {
    ONE = 'ONE_PLAYER',
    TWO = 'TWO_PLAYER',
};;

export const PLAYER_NUM = {
    [PLAYER.ONE]: 1,
    [PLAYER.TWO]: 2,
};;

export enum DIRECTION {
    DOWN = 'DOWN',
    LEFT = 'LEFT',
    RIGHT = 'RIGHT',
    UP = 'UP',
}; 

export enum EVENTYPE {
    BUTTON = 'button',
    SYSTEM = 'system',
};

export enum ACTION {
    PRESS = 'press',
}