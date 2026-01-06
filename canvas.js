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
        this.gravity = 0.03; 
        this.speedY = 0;
        this.lift = 2;
        this.poleWidth = 100;
        this.verticalGap = 200;
        this.horizontalGap = 250;
        this.score = 0;
        this.collision = 0;
        this.obstacleX = this.canvas.width;
        this.obstacleY = this.pickRandom();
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
        const ballTop = this.y - 20;
        const ballBottom = this.y + 20;
        const ballLeft = this.x - 20;
        const ballRight = this.x + 20;
        if( ballTop < this.obstacleY && ((ballRight - this.obstacleX) === 0)) return true;
        if( ballBottom > (this.obstacleY + this.verticalGap ) && (ballRight - this.obstacleX === 0)) return true;
        if( ballTop <=0 || ballBottom >= this.canvas.height) return true;
        return false;
    }
    handleJump(){
        this.speedY = -this.lift;
    }
    
    freeFall(){
        this.speedY += this.gravity;
        this.y += this.speedY;
        if(this.collisionDetection()){
            alert(`Your score is ${this.score}`);
            this.collision = 1;
            this.requestId = undefined;
            return;
        }
        this.requestId = requestAnimationFrame(this.freeFall);
        this.obstacleX -= 2;
        if(this.obstacleX + this.poleWidth < 0 ){
            if(this.collision === 0){
                this.score += 1;
            }
            this.obstacleX = this.canvas.width;
            this.obstacleY = this.pickRandom();
        }
        this.paintCanvas();
    }

    pickRandom(){
        const minHeight = this.canvas.height * 0.3;
        return Math.floor((Math.random() * (this.canvas.height*0.7 - minHeight)) + minHeight);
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