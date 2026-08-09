// Callback function
function processUser(name,calback){
    console.log("Processing User : " + name);
    calback(name);    
}
function welcome(name){
    console.log("Welcome, "+ name);    
}
processUser("Aman",welcome);



// setTimeout(function(){
//     console.log("3 second passed");   
// },3000)



// IIFE (Immediately Invoked function Expression)
(function(){
    // console.log("I run immediately!");
    
}())

let arr = [1, 2, 99, 4, 5];

// Remove 2 elements starting from index 1
console.log(arr.splice(1, 3))
// console.log( arr.splice(2, 1, 3));
console.log(arr);


console.log([10, 1, 5, 100].sort((a,b)=>(a-b))) // ascending order
// console.log([10, 1, 5, 100].sort((a,b)=>(b-a)))   // descending order

// let person = { name: "Aman", age: 25 };

// // Add
// person.city = "Bhopal";
// person["country"] = "India";

// // Update
// person.age = 26;

// Delete
// delete person.city;

// console.log(person);
// { name: "Aman", age: 26, country: "India" }

// let person = { name: "Aman", age: 25, city: "Bhopal" };

// for (let key in person) {
//     console.log(key, ":", person[key]);
// }




let todos = [];

function addTodo(task) {
    todos.push({ id: todos.length + 1, task, done: false });
}

function completeTodo(id) {
    let todo = todos.find(t => t.id === id);
    if (todo) todo.done = true;
}

function removeTodo(id) {
    todos = todos.filter(t => t.id !== id);
}

function showTodos() {
    todos.forEach(t => {
        console.log(`${t.id}. [${t.done ? "x" : " "}] ${t.task}`);
    });
}

addTodo("Learn JS");
addTodo("Build a project");
addTodo("Sleep");
completeTodo(1);
removeTodo(1)
showTodos();
// 1. [x] Learn JS
// 2. [ ] Build a project
// 3. [ ] Sleep