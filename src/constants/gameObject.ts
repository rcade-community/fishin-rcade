export const gameObject = {
    r: 100,
    g: 0,
    statBar: 380,
    range: 0,
    seconds: 0,
    fishPosition: 290,
    pole: 3,
    up: true,
    gameOver: false,
    fishExist: false,
    statBarExists: false,
    sounds: {
        reel: 'reel.mp3',
        splash: 'splash.mp3',
        throw: 'throw.mp3',
    },
    playAudio(sound: string){
        const context = new AudioContext();        
        let reelBigFish: AudioBuffer;
        window.fetch(sound)
          .then(response => response.arrayBuffer())
          .then(arrayBuffer => context.decodeAudioData(arrayBuffer))
          .then(audioBuffer => {
            reelBigFish = audioBuffer;
          });
          window.onkeyup = () => {
            play(reelBigFish);
            gameObject.pole -= 13;
        }
          window.onclick = () => {
            play(reelBigFish);
            gameObject.pole -= 13;
          }
      
          function play(audioBuffer: AudioBuffer) {
          const source = context.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(context.destination);
          source.start();
        }
  
  
      },
    fishingPole(){
        const net = document.querySelector('#innerRect');
        const animate = setInterval(() =>{
            this.pole += .4;
            net?.setAttribute('style', `transform:translateY(${this.pole}px)`)
            if(this.pole >= 336){
                this.pole -= 1;
            } else if (this.pole < 0){
                this.pole = 0
            } else if (this.gameOver){
                clearInterval(animate);
            }
        }, 10)  
       
    },
    fishOnHook(){
        const fish = document.querySelector('#fish');
        const animate = setInterval(() => {
            fish?.setAttribute('style', `transform:translateY(${this.fishPosition}px)`)
            if(this.fishPosition === -74 && !this.gameOver){
                this.fishPosition +=2
                this.up = false
            }else if(this.fishPosition === 290 && !this.gameOver){
                this.fishPosition -=2
                this.up = true
            }else if(!this.up && !this.gameOver){
                this.fishPosition +=2
            } else if(this.up && !this.gameOver){
                this.fishPosition -= 2
            } else if (this.gameOver){
                clearInterval(animate);
                return
            }
        }, 75)
    },
    gameOverSwitch(msg: string){
        this.playAudio(this.sounds.splash);
        const title = document.querySelector('.titleScreen') as HTMLElement;
        const titleScreen = document.createElement('h3')
        titleScreen.innerText = msg;
        title?.appendChild(titleScreen);
        const container = document.querySelector('.gameBoard') as HTMLElement;
        this.gameOver = true;
        
        if (title) title.style.visibility = 'visible'; 
        setTimeout(() =>{  
            titleScreen.style.display='none';
            if (container) container.style.display = 'none';
            // lake.lakeRipple() - removed circular dependency
        },1000)

    },
    fishStatbar(){
        
        const fishStats = document.querySelector('.fishStatsBox') as HTMLElement;
        const statsBox = document.querySelectorAll('svg');
        statsBox[1].setAttribute('width', '100%')
        const element = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        if (fishStats) fishStats.appendChild(statsBox[1]);
        if (!gameObject.statBarExists){
            statsBox[1].appendChild(element);
            gameObject.statBarExists = true;
        }
        const moveFish = setInterval(() => {
            element.setAttribute('height', `${this.statBar}px`)
            if (fishStats) fishStats.setAttribute('style', `background-color: rgb(${this.r},${this.g},0)`);
            this.range = this.pole - this.fishPosition;
            if (this.range >= 46 && this.range <= 72){
                this.r -= 1;
                this.g += 1;
                this.statBar -= 2.5;  
                this.seconds += .2;
                if (this.statBar<=0){
                    this.gameOverSwitch('Nice Catch!')  
                    clearInterval(moveFish)
                }
            }
            else if (this.range < 40 || this.range > 80 ){
                if (this.seconds > 0 && this.statBar < 390){
                    this.r += 1;
                    this.g -= 1
                    this.statBar += 2
                } else if (this.seconds > 2 && this.statBar >= 389){
                    this.gameOverSwitch('big1 got away!')
                    clearInterval(moveFish)
                }
            } 
          
        },40)
    },
    hookedAlert(){
        const title = document.querySelector('.titleScreen') as HTMLElement;
        const titleScreen = document.createElement('h1')
        titleScreen.innerText = 'Hit!';
        if (title) title.appendChild(titleScreen);
        setTimeout(() =>{
            if (title) title.style.visibility = 'hidden';
            titleScreen.innerText = '';
        },1000)
    },
    gameInit(){
        const container = document.querySelector('.container') as HTMLElement;
        if (container) container.style.display = 'block';
        const topSvg = document.querySelector('svg') as SVGElement | null;
        if (topSvg) topSvg.style.display = 'none';
        const fish = document.querySelector('#fish')
        const rect = document.querySelector('.rect')
        const innerRect = document.querySelector('#innerRect')
        const fishIcon = document.createElement('img')
        fishIcon.setAttribute('src', 'img/fish-solid.svg')
        if (innerRect) innerRect.setAttribute('style', 'opacity: 1')
        if (rect) rect.setAttribute('style', 'background-color: whitesmoke')
        this.fishingPole();
        this.fishOnHook();
        this.fishStatbar();
        this.playAudio(this.sounds.reel)
        if (!this.fishExist && fish){
            fish.appendChild(fishIcon);
            this.fishExist = !this.fishExist
        }
            
    },
}