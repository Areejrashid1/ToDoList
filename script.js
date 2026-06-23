let addBar= document.getElementById("addBar");
let content =document.getElementById("content");
let contentdiv = document.getElementById("contentdiv");
let tasksli = document.getElementById("tasks");
let ul= document.getElementById("ul");

function addTask(){
    if(addBar.value === " "){
        alert("Adding content is cumpolsory");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=`
        <div id="tickcircle"><i class="fa-solid fa-check"></i></div>
            <div id="content">${addBar.value}</div>
            <div id="cross">x</div>
        `
        li.setAttribute('id','tasks');
        ul.append(li);
        addBar.value="";
        savedata();
    }
}
ul.addEventListener("click", (e) => {
    if (e.target.id === "cross") {
        e.target.parentElement.remove();
        savedata();
    }
   else if (
        e.target.id === "content" ||
        e.target.id === "tickcircle" ||
        e.target.closest("#tickcircle")
    ) {
        let task = e.target.closest("#tasks");
        task.querySelector("#content").classList.toggle("active");
        task.querySelector("#tickcircle").classList.toggle("active");

        savedata();
    }
});
function savedata(){
    localStorage.setItem("data", ul.innerHTML);
}
function showlist(){
    ul.innerHTML = localStorage.getItem("data");
}
showlist();