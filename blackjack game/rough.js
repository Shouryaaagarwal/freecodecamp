//     let make =[
//         "let them play" ,
//      " the main function is to see that he "
//     ] 
//     let see = "them is not the samne" 
//    make.push(see) ;
//    console.log(make) ;  


// for(count= 1 ;count <21 ; count++){
//     console.log(count)
// } 


let sentance=["hi", "my ", "name", "is ", "shourya"] ; 


function getRandom(){
    let random = Math.floor(Math.random()*5) 
    return sentance[random]
} 
console.log(getRandom());