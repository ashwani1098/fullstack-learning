// Datatypes - Primitive and Non-Primitive (Based on how to store in memory and how to access it)

// Primitive
// call by value
// 7types : String, Number, Boolean, null, undefined, Symbol(to make a value unique), BigInt, 

const score = 100
const scoreValue = 100.3
const isLoggedIn = false
const outSideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

// console.log(id===anotherId);//false

const bigNumber = 232849333125444921n



// Non-Primitive (Reference type)
// call by reference
// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];

let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello World");
    
}


// console.log(typeof bigNumber)//bigint

// console.log(typeof outSideTemp);//type of null is object

// console.log(typeof userEmail);//undefined
// console.log(typeof myFunction);//function In detail it is object fn








// Javascript is dyanmically-typed language

