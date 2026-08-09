let sam = {
    name : "Sam",
    age : 25,
    // getAge : function(){
    //     const sayName = () => {
    //         console.log(this.name)
    //     }
    //     return sayName
    getAge : ()=>{
        console.log(this.age)   // undefined 
    }
}
sam.getAge()



// function sharing -->> call, apply, bind

// call
let student1 = {
    name : "Prahallad",
    age : 25,
    getDetails : function(city,state){
        console.log("i am " + this.name + ", " + this.age + " years old", city, state)
    }
}
let student2 = {
    name : "Sam",
    age : 30
}
let student3 = {
    name : "John",
    age : 35
}
let student4 = {
    name : "Rohit",
    age : 40
}
student1.getDetails.call(student2,"New York","UNITED STATES")   // call method is used to call the function of one object to another object
student1.getDetails.apply(student3,["London","UNITED KINGDOM"])   // apply method is used to call the function of one object to another object
student1.getDetails.bind(student4,"Delhi","INDIA")()   // does not call the function immediately . It return a new function.


