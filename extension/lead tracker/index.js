let myLeads=[] 
const inputEl= document.getElementById("input-el") 
let inputBtn = document.getElementById("input-btn")  
const ulEl = document.getElementById("ul-el")  
const deleteBtn  = document.getElementById("delete-btn")
//  localStorage.clear()  

const tabBtn = document.getElementById("tab-btn")
const leadsFromLocalStorage=JSON.parse(localStorage.getItem("myLeads")) 
console.log(leadsFromLocalStorage)
 


if(leadsFromLocalStorage){
    myLeads=leadsFromLocalStorage 
     render(myLeads)
}   
 
// const tabs =[
//     {url : "www.linkedin.com/in/shourya-agarwal-203560256"}
// ] 
tabBtn.addEventListener("click" , function(){
   

    chrome.tabs.query({active:true , currentWindow:true}, function(tabs){
console.log (tabs)
myLeads.push(tabs[0].url) 
localStorage.setItem("myLeads",JSON.stringify(myLeads))  
render(myLeads) 
    })


   
})


function render(leads){

    let listItem= "" ;
    
    for(let i = 0 ; i< leads.length ; i ++ ){
    //   ulEl.innerHTML+="<li>"+ myLeads[i]+ "</li>"  ;   
        listItem+= ` <li>

        <a target='_blank' href ='${leads[i]}'>${leads[i]}</a>
        
        </li>` 
        // const li = document.createElement("li") 
        // li.textContent= myLeads[i] 
        // ulEl.append(li)  s
    } 
    ulEl.innerHTML= listItem
}
 
deleteBtn.addEventListener("click", function(){
    console.log("double clicked"); 
    localStorage.clear() ;
    myLeads=[] ;
    render(myLeads);
})


inputBtn.addEventListener("click" , function(){
   myLeads.push(inputEl.value)  
   inputEl.value = ""   
localStorage.setItem("myLeads",JSON.stringify(myLeads)) 

  render(myLeads);  

  console.log(localStorage.getItem("myLeads"))
})  




