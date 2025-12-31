// example-1
let hold = document.getElementById("changetextbtn").addEventListener('click' , function(){
    let para = document.getElementById("myPara");
    para.textContent = "the para has changed";
});

// example-2
document.getElementById("Highlightfirstcity").addEventListener('click' , function(){
    let citylist = document.getElementById("cities");
    citylist.firstElementChild.classList.add("highlight");
});

// 
document.getElementById("changeorder").addEventListener('click' , function(){
   let order =  document.getElementById("coffeetype");
   order.textContent = "Espresso";
   order.style.padding = "5px";
   order.style.backgroundColor = "red";
   textSize = "5px";
});

document.getElementById("addnewItem").addEventListener('click' , function(){
    let newitem = document.createElement('li');
    newitem.textContent = "Clothes";
    document.getElementById("shoppinglist").appendChild(newitem);
});

document.getElementById("removelastTask").addEventListener('click' , function(){
    let taskList = document.getElementById("tasklist");
    taskList.lastElementChild.remove();
});

document.getElementById("Coffeelist").addEventListener('click' , function(event){
    if(event.target && event.target.matches(".CoffeeItem")){
        alert("you have selected " + event.target.textContent );
    }
});


document.getElementById("FeedbackForm").addEventListener('submit' , function(event){
    event.preventDefault();
    let feedback = document.getElementById("feedbackInput").value;
    console.log(feedback);
    document.getElementById("FeedbackDisplay").textContent = `Feedback is: ${feedback}`;
});

document.addEventListener("DOMContentLoaded" ,function(){
    document.getElementById("domstatus").textContent = "DOM Fully loaded.";
});

document.getElementById("toggleHighlight").addEventListener('click' , function(){
    let desrptext = document.getElementById("descriptiontext");
    desrptext.classList.toggle("highlight");

})