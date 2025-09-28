
let cards=[];
let sum  = 0 ;
 let hasBlackJack = false  ; 
 let isAlive  =false ; 
 let message = "" ; 
//  let sumEl = document.getElementById("sum-el")
 let sumEl = document.querySelector("#sum-el")
 let messageEl = document.getElementById("message-el") 
let cardsEl= document.querySelector("#cards-el")
 let player ={
names:"shourya" ,
chips: 450
 } 
 let playerEl = document.querySelector("#player-el")
 playerEl.textContent=player.names +": $" + player.chips 

function getRandomCard(){ 
    let mark= Math.floor(Math.random()*13)+1  
    if(mark>10){
        return 10 
    }else if(mark===1){
        return 11
    }else{
        return mark 
    }

}


 function startGame(){ 
    isAlive=true  ; 
    
let firstCard = getRandomCard() ;
let secondCard= getRandomCard() ; 
 cards=[firstCard , secondCard] ; 
sum = firstCard + secondCard; 


    renderGame();
  } 

  function renderGame(){
    cardsEl.textContent="Cards: "
    for(let i = 0 ; i<cards.length; i++){
        cardsEl.textContent+= cards[i]+ " " ;
    }
    sumEl.textContent="Sum:"+ sum 
     if(sum <=20 ){
         message ="do you want to play more?" ;
     }else if(sum===21){
         message ="You've got a black jack" ;
         hasBlackJack = true ;
     }else if(sum>21){
         message ="you're out of the game" ;
         isAlive = false ;
     }   

     messageEl.textContent = " "+message 
  }

  function newGame(){ 
    if(isAlive===true && hasBlackJack===false){

        let card = getRandomCard() ;
        sum+= card ; 
        cards.push(card) ;
        renderGame() ;
    }
  } 

