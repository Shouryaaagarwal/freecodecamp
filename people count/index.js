// let count = 0 ;
// console.log(count)  ; 

// let lapCompleted = 0 ;

// function lapCounter(){
//     lapCompleted = lapCompleted +1  
// } 
// lapCounter();
// lapCounter() ;
// lapCounter() ;
// console.log(lapCompleted)

 
let count =  0 ;  
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count_el") ;
console.log(countEl);

function increament(){
    count +=1 ;  
    countEl.innerText = count ;
  
} 
  
function save(){ 

let countstr  = count + "-" 
saveEl.innerText+= countstr ; // innertext ki jagah ham textContent bhi  
                            // kar sakte hai usme space ajayegi bss     
count = -1 ;
increament();
    
}

