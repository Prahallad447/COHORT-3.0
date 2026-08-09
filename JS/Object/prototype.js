let arr = [1,2,3,4,5]
let company ={
    title : "company",
    name : "ASP",
    Location : "Hyderabad",
    sayHello: function(){
        console.log("Hello from " + this.name)
    }
}
let student = {
    name : "Prahallad",
    age : 25,
}

// console.log(arr.__proto__)   // Array.prototype
// console.log(student.__proto__)   // Object.prototype

// console.log(Array.prototype.__proto__ === Object.prototype);


const user = Object.create(company)   // creating a new object with company as prototype
console.log(user)

student.__proto__ = company  // setting the prototype of student object to company object
student.sayHello()   // Hello from ASP
console.log(student) 