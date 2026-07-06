
 let boxs = document.querySelectorAll("#btn");
 let resetBtn = document.querySelector("#reset-btn");
 let newGamebtn = document.querySelector("#start-btn");
 let msgContainer = document.querySelector(".msg-container");
 let msg = document.querySelector("#msg");

 let turnO = true;  //  player1 -x player2 - o
 let moveCount = 0;

 const winPatterns = [
   [0,1,2],
   [0,3,6],
   [0,4,8],
   [1,4,7],
   [2,5,8],
   [2,4,6],
   [3,4,5],
   [6,7,8]
 ];

 const reStartGame = ()=>{
   turnO = true;
   moveCount = 0;
   enableBoxs();
   msgContainer.classList.add("hide");
 }

 boxs.forEach((btn)=>{
   btn.addEventListener("click",()=>{
      
      if(turnO){ // player - o
         btn.innerText = "O";
         turnO = false;

      }else{   // player -x
         btn.innerText = "X";
         turnO = true;
      }
      
      btn.disabled = true;
       moveCount++;

    let isWinner = checkWinner();

    if(!isWinner && moveCount === 9){
      showDraw();
    }

  });
   
 });

 const disableBoxs = ()=>{
   for (let box of boxs){
       box.disabled = true;
   }
 }

 const enableBoxs = ()=>{
   for (let box of boxs){
       box.disabled = false;
       box.innerText ="";
   }
 }

 const showWinner = (pos1val)=>{
   msg.innerText = `Congratulations, Winner is ${pos1val} `;
   msgContainer.classList.remove("hide");
   disableBoxs();
 }

 const showDraw = ()=>{
   msg.innerText = "Match Tie ";
   msgContainer.classList.remove("hide");
   disableBoxs();
 }

 
 const checkWinner = ()=>{
   
   for(let pattern of winPatterns){
      
      let pos1val = boxs[pattern[0]].innerText;
      let pos2val = boxs[pattern[1]].innerText;
      let pos3val = boxs[pattern[2]].innerText;

      if(pos1val != "" && pos2val != "" && pos3val != ""){
         if(pos1val === pos2val && pos2val === pos3val ){
            showWinner(pos1val);
            return true;

         }
      }
    
   }
   return false;
   
 }

 newGamebtn.addEventListener("click",reStartGame);
 resetBtn.addEventListener("click",reStartGame);