class Game {
    constructor(canvas){
        this.canvas = canvas;
        this.ctx = this.canvas.getContext('2d');
        this.initVars();
        this.freeFall = this.freeFall.bind(this);
        this.initMouseHandler();
        this.requestId = requestAnimationFrame(this.freeFall);
    }
    initVars(){
        this.x = this.canvas.width / 4;
        this.y = this.canvas.height / 2;
        this.gravity = 0.1; 
        this.speedY = 0;
        this.lift = 4;
        this.poleWidth = 100;
        this.verticalGap = 200;
        this.horizontalGap = 275;
        this.score = 0;
        this.collision = 0;
        this.obstacleX = this.canvas.width;
        this.arrX = [];
        this.arrY = [];
        this.ballRadius = 20;
        this.ball ={};
        this.passed = []; //to check which obstacles the ball has passed
        this.obstaclesNo = 0;
        this.generateObstaclesArray();
        this.canvas.tabIndex = 0;
        this.canvas.focus();
    }
    initMouseHandler(){
        this.canvas.addEventListener('keydown',(event)=>{
            if( event.code === 'Space'){
                event.preventDefault();
                this.handleJump();
            }
        });
    }

    paintCanvas(){
        this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height);
        this.createObstacles();
        this.ctx.beginPath();
        this.ctx.arc(this.x,this.y,20,0,2*Math.PI);
        this.ctx.fillStyle = 'white';
        this.ctx.fill();
        this.displayScore();
    }

    collisionDetection(){
        this.ball = {
            top: this.y - this.ballRadius,
            bottom: this.y + this.ballRadius,
            left: this.x - this.ballRadius,
            right: this.x + this.ballRadius
        }

        for(let i=0;i<this.obstaclesNo;i++){
            const pipeX = this.arrX[i];
            const topPole = {
                top: 0,
                bottom: this.arrY[i],
                left: pipeX,
                right: pipeX + this.poleWidth
            }

            const bottomPole = {
                top: this.arrY[i] + this.verticalGap,
                bottom: this.canvas.height,
                left: pipeX,
                right: pipeX + this.poleWidth
            }
            
            if(this.rectIntersect(this.ball,topPole) || this.rectIntersect(this.ball,bottomPole)) return true;
        }
        
        if( this.ball.top <=0 || this.ball.bottom >= this.canvas.height) return true;
        return false;
    }
    handleJump(){
        this.speedY = -this.lift;
    }
    
    freeFall(){
        this.speedY += this.gravity;
        this.y += this.speedY;
        if(this.collisionDetection()){
            this.collision = 1;
            cancelAnimationFrame(this.requestId);
            this.displayFinalScore();
            this.storeScore();
            return;
        }
        this.requestId = requestAnimationFrame(this.freeFall);
        for(let i=0;i<this.obstaclesNo;i++){
            if(this.arrX[i] + this.poleWidth <0){
                if (i===0){
                    this.arrX[i] = this.arrX[this.obstaclesNo -1] + this.horizontalGap;
                }else{
                    this.arrX[i] = this.arrX[i-1]+this.horizontalGap;
                }
                this.passed[i] = false;
                this.arrY[i] = this.pickRandom();
            }else{
                this.arrX[i]-=2;
            }
            if(this.arrX[i]<this.ball.left){
                if(!this.passed[i]){
                    this.score +=1;
                    this.passed[i] = true;
                }
            }
        }
        this.paintCanvas();
    }

    pickRandom(){
        const minHeight = this.canvas.height * 0.3;
        return Math.floor((Math.random() * (this.canvas.height*0.7 - minHeight)) + minHeight);
    }
    
    generateObstaclesArray(){
        this.obstaclesNo = Math.ceil(this.canvas.width/this.horizontalGap)+1;
        for (let i =0;i<this.obstaclesNo;i++){
            while (true){
                const poleHeight = this.pickRandom();
                if(i>0 && Math.abs(this.arrY[i-1] - poleHeight) > 40){
                    this.arrY.push(poleHeight);
                    break;
                }
                if(i===0){
                    this.arrY.push(poleHeight);
                    break;
                };
            }
            this.arrX.push(this.obstacleX + (i*this.horizontalGap));
            this.passed[i]=false;
        }
    }
    createObstacles(){
        for(let i=0;i<this.obstaclesNo;i++){
            this.ctx.fillStyle = 'red';
            const diff = this.canvas.height- (this.arrY[i]+this.verticalGap);
            this.ctx.fillRect(this.arrX[i],0,this.poleWidth,this.arrY[i]);
            this.ctx.fillRect(this.arrX[i],this.arrY[i]+this.verticalGap,this.poleWidth,diff);
        }
    }
    
    rectIntersect(a,b){
        return (
            a.left < b.right &&
            a.right > b.left &&
            a.top < b.bottom &&
            a.bottom > b.top
        );
    }
    displayScore(){
        this.ctx.fillStyle = '#ffffffff'
        this.ctx.font = "32px Arial";
        this.ctx.fillText(this.score,this.canvas.width/2,30);
    }
    displayFinalScore(){
        const cardSize = 200;
        const cardPosX = (this.canvas.width/2) - cardSize/2;
        const cardPosY = (this.canvas.height/2) -cardSize/2;
        this.ctx.fillStyle = '#6ccf51';
        this.ctx.fillRect(cardPosX,cardPosY,cardSize,cardSize); 
        this.ctx.font = "32px Arial";
        this.ctx.fillStyle = '#ffff'
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillText(this.score, cardPosX + cardSize/2, cardPosY + cardSize/2);
    }
    storeScore(){
        const bestScore = Number(localStorage.getItem('FlappyScore')) || 0;
        if(!bestScore || bestScore < this.score){
            localStorage.setItem('FlappyScore',this.score);
        }
    }
}
function startGame(){
    const canvas = document.getElementById("myCanvas");
    canvas.width = window.innerWidth / 2;
    canvas.height = window.innerHeight;
    new Game(canvas);
}
startGame();