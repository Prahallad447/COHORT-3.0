

const user = {
    name : "Prahallad",
    addresse : {
        city : "Medinipur",
        pin : 721458,
        loation : {
            lat : 14.5,
            lang : 276.5
        }
    }
}

// let {lat,lang} = user.address.loation;
// console.log(lat);

for(let key in user){
    console.log(key ,user[key] )
}

// console.log(Object.keys(user))   // when we need an array within the object
// console.log(Object.entries(user))   // Return an array whole object

// spread opperator( used for COPY the object)
let user2 = {...user}   

//assign
let user3 = Object.assign({price : Infinity} , user)

//deep clone (When we copy using spread operator the nested object pass the reference so if we change the any value of copying object so it is change the real object )
let user4 = JSON.parse(JSON.stringify(user))
// user4.address.city = "Kolkata"


//Optional chaning -- 
console.log(user?.address?.city)