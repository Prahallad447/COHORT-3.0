// AddEventListener -- (events)


// "click"  &  "dblclick"
// let p = document.querySelector("p");
// function dblclick(){
//     p.style.color = "red";
// }
// p.addEventListener("dblclick ",dblclick)
// p.removeEventListener("dblclick",dblclick)



// input
// let input = document.querySelector("input");
// input.addEventListener("input",function(info){
//     if(info.data !== null){
//         console.log(info.data)
//     }
// })



// change event
// let select = document.querySelector("select");

// let h1 = document.querySelector("h1");

// select.addEventListener("change",function(dets){
//     h1.textContent = `${dets.target.value} device selected`
// })



// keydown event(when we type something into window )
// let h1 = document.querySelector("h1");
// window.addEventListener("keydown",function(dets){
//     if(dets.key === " "){
//         h1.textContent = "SPC";
//     }
//     else{
//         h1.textContent = dets.key;
//     }
// })




// // file upload
// let btn = document.querySelector("#btn");
// let fileInput = document.querySelector("#file");

// btn.addEventListener("click",function(){
//     fileInput.click();
// })

// fileInput.addEventListener("change",function(dets){
//     // console.log(dets)
//     const filename = dets.target.files[0];
//     if(filename){
//         btn.textContent = filename.name;
//     }
//     // const files = dets.target.files[0];
//     // if(files)
// })





// //  submit event
// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector(".main")

// form.addEventListener("submit",function(dets){
//     dets.preventDefault();

//     let card = document.createElement("div");
//     card.classList.add("card")

    
//     let profile = document.createElement("div");
//     profile.classList.add("profile")

//     card.appendChild(profile)
//     console.log(card)

//     let img = document.createElement("img");
//     img.setAttribute("src", inputs[0].value)

//     let h2 = document.createElement("h2");
//     h2.textContent = inputs[1].value
//     let h5 = document.createElement("h5");
//     h5.textContent = inputs[2].value
//     let p = document.createElement("p");
//     p.textContent =inputs[3].value

//     profile.appendChild(img);
//     card.appendChild(profile);
//     card.appendChild(h2);
//     card.appendChild(h5);
//     card.appendChild(p);
//     main.appendChild(card);


//     inputs.forEach(element => {
//         if(element.type !== "submit")
//             element.value = "";
//     });
// })





// mouseover & mouseout event
let abcd = document.querySelector(".abcd");
// abcd.addEventListener("mouseover",function(){
//     abcd.style.backgroundColor = "blue";
// })
// abcd.addEventListener("mouseout",function(){
//     abcd.style.backgroundColor = "pink";
// })

window.addEventListener("mousemove",function(dets){
    abcd.style.top = dets.clientY + "px";
    abcd.style.left = dets.clientX + "px";
})