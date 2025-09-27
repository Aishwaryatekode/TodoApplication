let rootE1 = document.getElementById("root");
let userInE1 = document.getElementById("userIn");
let msgE1 = document.getElementById("msg");

function getTodoList(){
let localStorageData = localStorage.getItem("myList");

if(localStorageData === null)
{
    return[];
}
else{
    let parseData = JSON.parse(localStorageData);
    return(parseData);
}
}

let todoList = getTodoList();

function onStatusChange(checkId,titleId){
      let mycheckBox = document.getElementById(checkId);
      let myTitle = document.getElementById(titleId);

      console.log(myTitle);

      if(mycheckBox.checked){
        myTitle.style.textDecoration = "line-through";
      }
      else{
        myTitle.style.textDecoration = "none";
      }
}

function onDelateTodo(todoId){
    let myTodo = document.getElementById(todoId);
    rootE1.removeChild(myTodo);
    todoList = todoList.filter(todo => "todo" + todo.id !== todoId);

    onSaveTodoList(); 
}

function createAndAppendTodo(todo){

    //creating ids for upcoming logics retriving it from object which pass as argument//
    let checkboxId = "checkBox" + todo.id;
    let titleId = "title" + todo.id;
    let todoId = "todo" + todo.id;

    let listE1 = document.createElement("li");
    listE1.classList.add( "list-cont" );
    listE1.id = todoId;
    rootE1.appendChild(listE1);

    let checkBoxE1 = document.createElement("input");
    checkBoxE1.type = "checkBox";
    checkBoxE1.id = checkboxId;

    //for manuplating title we need to give this checkbox an event//
    checkBoxE1.onclick = function(){
        onStatusChange(checkboxId,titleId);
    }
    listE1.appendChild(checkBoxE1);

    let labelE1 = document.createElement("label");
    labelE1.classList.add("label-cont");
    labelE1.htmlFor =  checkboxId;
    listE1.appendChild(labelE1);

    let titleE1 = document.createElement("h4");
    titleE1.textContent = todo.title;
    titleE1.id = titleId;
    labelE1.appendChild(titleE1);

    let dltbtn = document.createElement("button");
    dltbtn.classList.add("dlt-btn");
    dltbtn.onclick = function(){
        onDelateTodo(todoId);
    }
    labelE1.appendChild(dltbtn);

    //<i class="fa-solid fa-trash"></i>//
    let iconE1 = document.createElement("i");
    iconE1.classList.add("fa-solid", "fa-trash");
    dltbtn.appendChild(iconE1);
}


//here we are iterating over todolist and calling createandappend todo//
for(let each of todoList){
     createAndAppendTodo(each);
}

function onAddTodo(){
    let userVal = userInE1.value;
    let uniqueId = todoList.length + 1;

    if(userVal===""){
       msgE1.textContent ="please provide value";
    }
    else{
           
    let newTodo ={
        id:uniqueId,
        title: userVal
    }
    

  //in this function will execute length of time of todolist//
    createAndAppendTodo(newTodo);

    todoList.push(newTodo);
    onSaveTodoList(); 
}

userInE1.value = "";
console.log(todoList);
}

function onSaveTodoList(){
    let stringiFyTodo = JSON.stringify(todoList);
    localStorage.setItem("myList",stringiFyTodo );
}
