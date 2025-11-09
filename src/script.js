const boxes = document.querySelectorAll('#box');
const resetButton = document.querySelector('#resetBtn');
const newGameBtn = document.querySelector('#newGameBtn');
const msgContainer = document.querySelector('#msgContainer');
let msg = document.querySelector('#msg')

let turnO = true;

const winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame = ()=>{
    turnO =true;
    enableBoxes();
    msg.classList.add('hide');
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log('clicked');
        if (turnO) {
            box.innerText = 'O';
            turnO = false;
        }else{
            box.innerText = 'X';
            turnO = true;
        }
        box.disabled = true;
        checkWinner();
    });
});

const disableBoxes = ()=>{

    for (let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = ()=>{

    for (let box of boxes){
        box.disabled = true;
        box.innerText = "";
    }
}

const showWinner=(winner)=>{
    msg.innerText=`winner is ${winner}`;
    msg.classList.remove('hide');
    disableBoxes();
}

const checkWinner = ()=>{
    for (let pattern of winPattern){
        console.log(pattern[0],pattern[1],pattern[2]);
            let position1value = boxes[pattern[0]].innerText;
            let position2value = boxes[pattern[1]].innerText;
            let position3value = boxes[pattern[2]].innerText;

            if (position1value !="" && position2value !="" && position3value !=""){
                if(position1value === position2value && position2value === position3value){
                    console.log('winner',position1value);
                    showWinner(position1value);
                   
                }
            }
    }
}

newGameBtn.addEventListener('click',resetGame);
resetButton.addEventListener('click',resetGame);