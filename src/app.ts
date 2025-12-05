import { on } from "@rcade/plugin-input-classic";
import { gameObject } from './constants';

export class FishinGame {
    gameStarted: boolean;
    fishInLake: boolean;
    fishHookPosition: {
        top: number,
        left: number,
    }
    constructor() {
        this.gameStarted = false;
        this.fishInLake = false;
        this.fishHookPosition = { top: -220, left: 1 };
    }
    lakeRipple() {
        gameObject.playAudio(gameObject.sounds.throw)
        /*
        const wavesClass = document.querySelector<HTMLElement>('.wavesClass');
        if (wavesClass) {
            wavesClass.style.display = 'flex';
            wavesClass.setAttribute('style', 'transform: translateY(-29rem);')
        }
        */
        const topSvg = document.querySelector<SVGElement>('svg');
        if (topSvg) topSvg.style.display = 'inline';
        const container = document.querySelector<HTMLElement>('.container')
        if (container) container.style.display = 'none';
        const gameBoard = document.querySelector<HTMLElement>('.gameBoard')
        if (gameBoard) gameBoard.style.display = 'inline';
        this.moveWaves();
        this.goFishing();
        if (!this.fishInLake) {
            this.fishSwimming();
        };
        gameObject.r = 100;
        gameObject.g = 0;
        gameObject.statBar = 380;
        gameObject.seconds = 0;
        gameObject.range = 0;
        gameObject.fishPosition = 290;
        gameObject.pole = 3;
    };
    moveWaves() {
        const waves = document.querySelectorAll('.lakeWaves');
        waves.forEach((_, index) => {
            if (index % 2 === 0) {
                waves[index].classList.add('even')
            } else {
                waves[index].classList.add('odd')
            }
        });
    };
    goFishing() {
        gameObject.gameOver = false

        if (!this.fishInLake) {
            on("press", (e) => {
                console.log(e);
                const fishInWater = document.getElementById('fishInWater');
                const hookLine = document.querySelector<HTMLElement>('.fishhookcontainer');
                if(hookLine){
                    hookLine.classList.add('visible');
                    setTimeout(() => {
                        hookLine.classList.remove('visible');
                    }, 100);
                    if(e.button === 'UP') this.fishHookPosition.top -= 10;
                    if(e.button === 'DOWN') this.fishHookPosition.top += 10;
                    if(e.button === 'LEFT') this.fishHookPosition.left -= 10;
                    if(e.button === 'RIGHT') this.fishHookPosition.left += 10;
                    hookLine.style.top = `${this.fishHookPosition.top}px`;
                    hookLine.style.left = `${this.fishHookPosition.left}px`;
                    
                    // Check for intersections with fishInWater
                    const hookRect = hookLine.getBoundingClientRect();
                    const allElements = document.querySelectorAll('*');
                    
                    allElements.forEach((element) => {
                        const rect = element.getBoundingClientRect();
                        const isIntersecting = !(
                            rect.right < hookRect.left ||
                            rect.left > hookRect.right ||
                            rect.bottom < hookRect.top ||
                            rect.top > hookRect.bottom
                        );
                        
                        if (isIntersecting && element.id === 'fishInWater') {
                            gameObject.playAudio(gameObject.sounds.splash);
                            console.log('Hook intersecting with fishInWater!', element);
                        }
                    });
                }
                console.log(fishInWater?.getBoundingClientRect());

            })
            /*
            document.querySelector('.wavesClass')?.addEventListener('click', e => {
                console.log(e);
                if (e.target.id === 'fishInWater') {
                    gameObject.gameInit();
                }
            })
            */
        }
    };
    fishSwimming() {
        const waves = document.querySelector('svg');
        const fishy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        fishy.setAttribute('id', 'fishInWater')
        fishy.setAttribute('fill', '#ff4f7d');
        fishy.setAttribute('d', 'M183.438,126.222c-6.108,0-11.441,3.718-14.41,6.899l-5.928-4.483c-0.823-0.624-2.053,0.041-1.843,0.995 l1.642,7.451l-1.642,7.451c-0.211,0.955,1.019,1.618,1.842,0.995l5.929-4.484c2.968,3.181,8.302,6.898,14.41,6.898 c9.33,0,16.896-8.688,16.896-10.861S192.768,126.222,183.438,126.222z M189.373,138.712c-0.899,0-1.629-0.729-1.629-1.629 c0-0.9,0.729-1.629,1.629-1.629c0.9,0,1.629,0.729,1.629,1.629C191.001,137.983,190.272,138.712,189.373,138.712z')
        waves?.insertBefore(fishy, waves.children[18])
        this.fishInLake = !this.fishInLake
    };
}