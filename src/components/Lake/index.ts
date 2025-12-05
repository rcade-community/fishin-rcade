import { gameObject } from '../GameObject';
export const lake = {
    fishInLake: false,
    goFishing(){
            gameObject.gameOver=false
                    
        if (!this.fishInLake){
            document.querySelector('.wavesClass').addEventListener('click', e =>{ 
                if (e.target.id === 'fishInWater'){
                    gameObject.gameInit();
                }
            })
        }
    },
    moveWaves(){
        const waves = document.querySelectorAll('.lakeWaves');
            waves.forEach((item, index)=>{
                if (index % 2 === 0){
                    waves[index].classList.add('even')
                } else {
                    waves[index].classList.add('odd')
                }
            });
    
        
    },
    fishSwimming(){
        const waves = document.querySelector('svg');
        const fishy = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        fishy.setAttribute('id','fishInWater')
        fishy.setAttribute('fill','#ff4f7d');
        fishy.setAttribute('d','M183.438,126.222c-6.108,0-11.441,3.718-14.41,6.899l-5.928-4.483c-0.823-0.624-2.053,0.041-1.843,0.995 l1.642,7.451l-1.642,7.451c-0.211,0.955,1.019,1.618,1.842,0.995l5.929-4.484c2.968,3.181,8.302,6.898,14.41,6.898 c9.33,0,16.896-8.688,16.896-10.861S192.768,126.222,183.438,126.222z M189.373,138.712c-0.899,0-1.629-0.729-1.629-1.629 c0-0.9,0.729-1.629,1.629-1.629c0.9,0,1.629,0.729,1.629,1.629C191.001,137.983,190.272,138.712,189.373,138.712z')
        waves.insertBefore(fishy, waves.children[18])
        this.fishInLake = !this.fishInLake
    },
    lakeRipple(){
        gameObject.playAudio(gameObject.sounds.throw)
        const wavesClass = document.querySelector('.wavesClass');
        wavesClass.style.display = 'flex';
        wavesClass.setAttribute('style','transform: translateY(-29rem);')
        const topSvg = document.querySelector('svg');
        topSvg.style.display = 'inline';
        const container = document.querySelector('.container')
        container.style.display ='none';
        const lakeFront = document.querySelector('.container')
        const gameBoard = document.querySelector('.gameBoard')
        gameBoard.style.display ='inline'
        this.moveWaves();
        this.goFishing();
        if(!this.fishInLake){
            this.fishSwimming();
        };
        gameObject.r = 100;
        gameObject.g = 0;
        gameObject.statBar = 380;
        gameObject.seconds = 0;
        gameObject.range = 0;
        gameObject.fishPosition = 290;
        gameObject.pole = 3;
    },
    
    
}
