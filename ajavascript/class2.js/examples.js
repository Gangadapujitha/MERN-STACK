// let a=10;
// console.log(a);

// let a=undefined;
// console.log(a);

// let b=null;
// console.log(b);

// console.log(undefined==null);  //value undefined
// console.log(undefined==null);  //we are checking for data type as well.

// console.log(typeof undefined);
// console.log(typeof null);

// let a=5;
// let b="5";
// console.log(a==b);
// console.log(a===b);

//ternary operatory
// let age=18;
// console.log(age>18?"can vote":"can't vote");

//      TASKS          //

// let a=34;
// console.log(a);
// if(a%5==0)
//     console.log("divisible by 5");
// else
//     console.log("not divsible by 5");

//      PRIME OR NOT      //

let a=15;
console.log(a);
let flag=0;
for(let i=1;i<=a;i++)
{
    if(a%i==0)
    {
        flag++;
    }    
}
if(flag==2)
    console.log("it is a prime number");
else 
    console.log("it is not a prime number");

