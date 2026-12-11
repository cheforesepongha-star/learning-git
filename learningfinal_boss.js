theLeads=[]
const theInput=document.getElementById("theInput")
const theOutput=document.getElementById("theOutput")
const theButton=document.getElementById("theButton")
let theLeadsStorage=JSON.parse(localStorage.getItem("theLeads"))
if (theLeadsStorage){
myLeads=theLeadsStorage
render()
}

theButton.addEventListener("click",function (){

   theLeads.push(theInput.value)
   theInput.value=""
   localStorage.setItem("myLeads",JSON.stringify(myLeads))
   render()
})
function render(){
   theList=""
   for(let i=0;i<theLeads.length;i++) {
      theList += `<li><a>${theLeads[i]}</a></li>`
   }
   theOutput.innerHTML=theList
}