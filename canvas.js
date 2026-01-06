class Game {
    constructor(canvas){
        this.canvas = canvas;
        this.ctx = this.canvas.getContext('2d');
        this.x = this.canvas.width / 4;
        this.y = this.canvas.height / 2;
        this.gravity = 0.1; 
        this.speedY = 0;
        this.lift = 4;
        this.poleWidth = 100;
        this.verticalGap = 200;
        this.horizontalGap = 250;
        this.obstacleX = this.canvas.width;
        this.obstacleY = this.pickRandom();
        this.freeFall = this.freeFall.bind(this);
        this.initMouseHandler();
        requestAnimationFrame(this.freeFall);
    }
    
    initMouseHandler(){
        this.canvas.addEventListener('click',()=>this.handleJump());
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
    }

    collisionDetection(){

    }
    handleJump(){
        this.speedY = -this.lift;
    }
    
    freeFall(){
        this.speedY += this.gravity;
        this.y += this.speedY;
        requestAnimationFrame(this.freeFall);
        this.obstacleX -= 4;
        
        if(this.obstacleX + this.poleWidth < 0 ){
            this.obstacleX = this.canvas.width;
            this.obstacleY = this.pickRandom();
        }
        this.paintCanvas();
    }

    pickRandom(){
        const minHeight = window.innerHeight * 0.3;
        return Math.floor((Math.random() * (window.innerHeight*0.7 - minHeight)) + minHeight);
    }
    
    createObstacles(){
        this.ctx.fillStyle = 'red';
        const diff = this.canvas.height- (this.obstacleY+this.verticalGap);
        this.ctx.fillRect(this.obstacleX,0,this.poleWidth,this.obstacleY);
        this.ctx.fillRect(this.obstacleX,this.obstacleY+this.verticalGap,this.poleWidth,diff);
    }
}

function startGame(){
    const canvas = document.getElementById("myCanvas");
    canvas.width = window.innerWidth / 2;
    canvas.height = window.innerHeight;
    new Game(canvas);
}
startGame();