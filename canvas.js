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
        this.horizontalGap = 275;
        this.score = 0;
        this.collision = 0;
        this.obstacleX = this.canvas.width;
        this.arrX = [];
        this.arrY = [];
        this.obstaclesNo = 0;
        this.generateObstaclesArray();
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
        const ballRadius = 20;
        const ball = {
            top: this.y - ballRadius,
            bottom: this.y + ballRadius,
            left: this.x - ballRadius,
            right: this.x + ballRadius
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
            
            if(this.rectIntersect(ball,topPole) || this.rectIntersect(ball,bottomPole)) return true;
        }
        
        if( ball.top <=0 || ball.bottom >= this.canvas.height) return true;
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
            cancelAnimationFrame(this.requestId);
            return;
        }
        this.requestId = requestAnimationFrame(this.freeFall);
        for(let i=0;i<this.obstaclesNo;i++){
            if(this.arrX[i] + this.poleWidth <0){
                this.arrX[i] = this.canvas.width + this.horizontalGap;
                this.arrY[i] = this.pickRandom();
            }else{
                this.arrX[i]-=2;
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
            this.arrY.push(this.pickRandom());
            this.arrX.push(this.obstacleX + (i*this.horizontalGap));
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
}

function startGame(){
    const canvas = document.getElementById("myCanvas");
    canvas.width = window.innerWidth / 2;
    canvas.height = window.innerHeight;
    new Game(canvas);
}
startGame();