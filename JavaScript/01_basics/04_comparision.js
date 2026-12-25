//Basic
// console.log(2>1);
// console.log(2!=1);


//Problem
// console.log("2" > 1);//automatically converted
// console.log("02" > 1);//automatically converted

//NULL
// console.log(null > 0);//false
// console.log(null == 0);//false
// console.log(null >= 0);//true 

//IMPORTANT
// The reason is that an equality check == and comparision > < >= <= work diffrently
// Comparisions convert null to a number, treating it as 0.
// That's why (3) null >= 0 is true and (1) null > 0 is false.


// console.log(undefined == 0);//false
// console.log(undefined > 0);//false
// console.log(undefined >= 0);//false


// strict check
//=== (It not only checks the value it also checks the data type)

// console.log("2" == 2);//true
// console.log("2" === 2);//false





// Avoid this type(null and undefined different datatypes) of problamtic conversions.
// Always try clean code.







