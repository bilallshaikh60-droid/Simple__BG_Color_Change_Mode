// fullName="My name";
// let age;
// age=90;
// x=null;
// y=undefined;
// isAllow=true;

// const Pie=3.142;


// console.log(fullName);
// console.log(isAllow);
// console.log(age);

// const student={
//     age:2,
//     name:"xyz",
//     cgpa:4.9,
// };

// console.log(student.cgpa); 

// student.age=student.age+2;
// console.log(student["age"]);

// const product={
//     name:"Parker Jotter Standard",
//     rating:4.0,
//     color:"black",
//     isDeal:true,
//     price:270.90,
// };

// const profile={
//     userName:"qwerty",
//     posts:123,
//     followers:"569k",
//     following:90,

// };


// const num = prompt("Enter a number: ");
// if(!num){
//     prompt("Please enter a number");
// }
// if (num % 5 == 0) {
//     // console.log("Multiple of 5");
//     alert("Multiple of 5");
// }
// else{
//     // console.log("Not a multiple");
//     alert("NOT a Multiple of 5");
// }


// let sum=0;
// for(let i=1;i<=10;i++){
//     sum+=i;
// }
// console.log("sum= ",sum);

// while(true){
//   let msg= prompt();
//     if(msg=="hi"){
//        msg= prompt();
//     }
//     else{
//         break;
//     }
// }

// let i=7;
// do{
//     console.log(i);
//     i++;
// }while(i<=10);

// let str="IndIa";
// for(let x of str){
//     console.log(x);
// }


// for(let num=1;num<=100;num++){
//     if(num%2==0){
//         console.log(num);
//     }
// }

// while (true) {
// let gameNum = 7;
// let userNum = prompt("Pick a number from 1-10: ");
//     if (!userNum) {
//         userNum = prompt("Pls pick a number:");
//     }
//     else if (userNum <= 0 || userNum > 10) {
//         userNum = prompt("Pick ONLY between 1-10 ");
//     }

//     else if(userNum==gameNum) {

//         alert("Brilliant U Guessed it Right!! ");
//         break;
//     }
//     else{
//         alert("-- try again --");
//     }
// }

//strings

// let str='hello';
// console.log(str.length);
// console.log(str[2]);

//Template literals

// let userName=prompt("Enter your Full_Name(without_spaces):");
// let result=alert(`Username = @${userName}${userName.length}`);
// console.log(result);


// let items = [250, 300, 900, 880, 350, 510];

// for (let val = 0; val < items.length; val++) {
//     let offer = items[val] / 10;
//     items[val] -= offer;
// }

// items.push(99);
// console.log(items)
// items.pop()
// console.log(items.toString())



// let items = [250, 300, 900, 880, 350, 510];

// items.splice(2,0,101,102,103,104)

// let companies=["Microsoft","Bloomberg","Uber","IBM","Google"]

// companies.splice(2,1,"Ola")
// companies.push("Amazon")
// console.log(companies)

// FUNCTIONS

//     function myFunction(msg){
//         alert(`Welcome to ${msg}`);
//     }
//  m="Java script";
//     myFunction(m);


// function add(a,b){
//     return a+b;
// }
// console.log(add(3,6));

// function vowels(str){
//     let count=0;
//     for(let i of str){
//         if(i=='a'||i=='e'||i=='i'||i=='o'||i=='u'){
//             count++;
//         }
//     }
//     return count;
// }

// st="indiniaa";
// console.log(`Vowels ${vowels(st)}`);

// const vowelsFunc=(str)=>{
//     let count=0;
//     for(let i=0;i<str.length;i++){
//         if(str[i]=='a'||str[i]=='e'||str[i]=='i'||str[i]=='o'||str[i]=='u'){
//             count++
//         }
//     }
//     return count;
// }

// str="hello java scriptiansaaa";
// console.log(`Vowels are ${vowelsFunc(str)}`)



// let arr=[1,2,3,4,5,6]

// arr.forEach((arr)=>{
//         console.log(arr**2)
//     })


// let arr=[1,2,3,4,5,6]

// let newArr=arr.filter((val)=>{
//     return val%2!==0
// })

// console.log(newArr)


// let arr=[1,2,3,4,5,7]

// let sumArray=arr.reduce((prev,curr)=>{
//     return prev>curr?prev:curr;
// })

// console.log(sumArray)


// let marks=[34,67,89,90,99,98,91];

// let topperArray=marks.filter((val)=>{
//     return val>=90;
// })

// console.log(topperArray)

// function createArray(n){
//     let arr=[]
//     for(let i=1;i<=n;i++){
//         arr[i-1]=i;
//     }
//     return arr
// }
// let userNumber=prompt("Enter a number: ")
// console.log(createArray(userNumber))

// let sumOfArrayElements=createArray.reduce((prev,curr)=>{
//         return prev+curr;
// })

// console.log(sumOfArrayElements());

// let msg=document.querySelector("h2");
// console.dir(msg.innerText=msg.innerText+" from Unknown");

// let divs=document.querySelectorAll(".box")
// divs[0].innerText="hello ";
// divs[1].innerText="world ";
// divs[2].innerText="fro js";


// let divs=document.querySelectorAll(".box")
// for(let div of divs){
//     console.log(div.innerText)
// }

// let div=document.querySelector(".box");
// console.log(div);


// console.log(div.setAttribute("class","123"))

// let div=document.querySelector(".box");
// div.style.backgroundColor="cyan"
// div.style.backgroundColor="red"
// div.style.fontSize="9px";
// div.innerText="Heello"



// let btn=document.createElement("button");

// btn.style.backgroundColor="red";
// btn.style.color="white";
// btn.innerText="Click_Me";
// document.querySelector("body").prepend(btn);


// let para=document.querySelector("P");
// para.classList.add("newClass")


//  EVENTS-----


// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("btn1 was clicked");
//     let a=12;
//     console.log(a);
// }


// let div=document.querySelector("#div");
//  div.onmouseover=()=>{
//         console.log("inside DIV")
// }


// let btn=document.querySelector("#btn1");

// btn.addEventListener("click",()=>{
//     console.log("Handler_1");
// })

// const handler2=()=>{
//     console.log("Handler_2");
// }

// btn.addEventListener("click",handler2);

// btn.addEventListener("click",()=>{
//     console.log("Handler_3");
// })

// btn.removeEventListener("click",handler2);


//TOGGLE_BTN
let tg_btn = document.querySelector("#tg-btn");
let currMode = "light";

tg_btn.addEventListener("click", () => {
    if (currMode === "light") {
        currMode = "dark"
        document.querySelector("body").style.backgroundColor = "black";
        tg_btn.classList.remove("dark");
        tg_btn.classList.add("light");

    } else {
        currMode = "light"
        document.querySelector("body").style.backgroundColor = "white";
        tg_btn.classList.remove("light");
        tg_btn.classList.add("dark");
    }
})