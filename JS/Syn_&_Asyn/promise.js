// Promise
// async function fetchData() {
//     let response = await fetch('https://picsum.photos/v2/list');
//     let data = await response.json();
//     console.log(data);
// }
// fetchData();       // returm promise pending


// creating a promise
// function orderFood() {
//     let myOrder = new Promise((resolve, reject) => {
//         console.log("Ordering food...");
//         let orderStatus = true;
//         setTimeout(function () {
//             if (orderStatus) {
//                 console.log("Order placed successfully");
//                 resolve();
//             } else {
//                 reject();
//             }
//         }, 2000);
//     }).then(function () {
//         console.log("Making a payment..");
//         let paymentStatus = false;
//         return new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 if (paymentStatus) {
//                     console.log("Payment successful");
//                     resolve();
//                 } else {
//                     console.log("Payment failed");
//                     reject();
//                 }
//             }, 2000);
//         });
//     })
//         .then(function () {
//             console.log("eat food");
//         })

//         .catch(function () {
//             console.log("Order failed");
//         })
// }
// orderFood()




// fetch('https://fakestoreapi.com/products/')
// .then(function(data){
//     console.log("data fetched successfully");
//     return data.json();
// })
// .then(function(mydata){
//     console.log(mydata);
// })
// .catch(function(){
//     console.log("Error in fetching data");
// })








// using try catch block
async function fetchData() {
    let my_API = 'https://fakestoreapi.com/products/';
    try {
        let response = await fetch(my_API);
        let data = await response.json();
        data.forEach((element) => {
            console.log(element.title);
        });
    } catch (error) {
        console.error("Error in fetching data");
    }
}
fetchData();