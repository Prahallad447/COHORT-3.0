// // Constructor function is a special type of function that is used to create and initialize objects in JavaScript. It is called using the `new` keyword, which creates a new instance of the object defined by the constructor function.

// // Example of a constructor function
// function CreateBook(bookName,author,price){
//     this.bookName = bookName;
//     this.author = author;
//     this.price = price;
//     this.getBookDetails = function(){
//         return `Book Name: ${this.bookName}, Author: ${this.author}, Price: ${this.price}`;
//     }
// }
// let book1 = new CreateBook('Harry Potter', 'J.K. Rowling', 500);  // Creating a new instance of CreateBook
// let book2 = new CreateBook('The Great Gatsby', 'F. Scott Fitzgerald', 300);  // Creating another instance of CreateBook
// console.log(book1.getBookDetails())  // Output: CreateBook { bookName: 'Harry Potter', author: 'J.K. Rowling', price: 500 }
// console.log(book2.getBookDetails())  // Output: CreateBook { bookName: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 300 }


// function MakeStudent(fname,lname,contact,isVerified){
//     this.fname = fname;
//     this.lname = lname;
//     this.contact = contact;
//     this.isVerified = isVerified;
// }
// let showProfile = function(){
//         if(this.isVerified){
//             console.log(`Name : ${this.fname} ${this.lname}, Contact : ${this.contact}`);
//         }
//         else{
//             console.log("Profile is not verified");
//         }
// }
// MakeStudent.prototype.showProfile = showProfile;  // Adding the showProfile method to the prototype of MakeStudent

// let s1 = new MakeStudent('Prahallad','Maiti', 1234567890, true);
// let s2 = new MakeStudent('Sayan','Metya', 9876543210, false);
// let s3 = new MakeStudent('Asfak','Ahamed', 4567891230, true);
// s2.showProfile();



// prototypal inheritance .

// class MakeStudents{
//     constructor(fname,lname,contact,isVerified){
//         this.fname = fname;
//         this.lname = lname;
//         this.contact = contact;
//         this.isVerified = isVerified;
//     }
//     showProfile(){
//         if(this.isVerified){
//             console.log(`Name : ${this.fname} ${this.lname}, Contact : ${this.contact}`);
//         }
//         else{
//             console.log("Profile is not verified");
//         }
//     }
// }
// let s1 = new MakeStudents('Prahallad','Maiti', 1234567890, true);
// let s2 = new MakeStudents('Sayan','Metya', 9876543210, false);
// let s3 = new MakeStudents('Asfak','Ahamed', 4567891230, true);
// s2.showProfile();





// prototypel inheritance : Prototypal inheritance is JavaScript's mechanism for allowing one object to inherit properties and methods from another object through the prototype chain.
let dada ={
    name : "Dada",
    age : 70,
    land :"200 acres"
}
let papa = {
    name : "Papa",
    age : 50,
    car : "Dream bike"
}
let me = {
    name : "Me",
    age : 25
}
me.__proto__ = papa;
papa.__proto__ = dada;

console.log(me.land);  





// Clssical constructor
class user {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
class admin extends user {
    constructor(name, age, role) {
        super(name, age); // Call the parent class constructor
        this.role = role;
    }
}
let u1 = new admin("Alice", 30, "Super Admin");
u1.greet(); // Output: Hello, my name is Alice and I am 30 years old.