import { 
    DIRECTION,
    EVENTYPE,
    PLAYER,
} from "../constants"

export interface EventPayload {
    button: PLAYER | DIRECTION;
    player: 1 | 2;
    pressed: boolean;
    type: EVENTYPE;
}