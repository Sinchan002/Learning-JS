// // Functions

// console.log("Hello World")
//  function myfunction(){
//     console.log("Hello from function")
//  }

//  myfunction();

// //  Function with parameter
//   function myfunction2(a,b){
//     console.log("Hello from function"+" "+(a+b))
//  }

//  myfunction2(10,20);

// //  Arrow Function
// const arrow_sum = (a,b)=>{
//     console.log( a+b)
// }
// arrow_sum(6,7)

// const mul_Arrow = (x,y)=>{
//     console.log(x*y)
// }
// mul_Arrow(4,8)

function find_vowel(str){
    x=0;
    str1 = str.toLowerCase();
 for (let element of str1) {
        if (element === 'a' || element === 'e' || element === 'i' || element === 'o' || element === 'u') {
            x++;
        }
    }
  console.log(x)
}
find_vowel("Sinchan")
 
let arr = [1,2,3,4,5,6];

arr.forEach((val)=>{
    console.log(val*val)  
})

let newArr = arr.filter((val) =>{
    return val%3 === 0
})
console.log(newArr)

let sumArr = arr.reduce((res,curr)=>{
    return res+curr
})
console.log(sumArr)
