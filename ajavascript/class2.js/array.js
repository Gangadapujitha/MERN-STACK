//let arr=[1,2,3,4,5,6];

//methods of the array

//arr.push(7,8);           // add elemnet at the end of the array
//arr.pop();               //pop at the end of the array
//arr.unshift(0);          //push elment at the starting of the array
// arr.shift();               //pop elements at front of the array
// console.log(arr);

//declation of array

// let arr1=new Array(1,2,3,4,5,6);
// console.log(arr1);

//forEach method

// let arr1=[1,2,3,4,5];
// arr1.forEach((num)=>{
//     console.log(num);    
// })

// let arr2=arr1.map((num)=>{
//     return num*num;
// });
// console.log(arr2);
//console.log(arr1);

//   Filter method
// let arr3=arr1.filter((num)=>{
//     return num%2==0
// });
// console.log(arr3);
// console.log(arr1);

// let obj={
//     nam:"pujitha",
//     age:21,
//     salary:50000,
//     address:"srikakulam",
// };
// console.log(obj.nam());

// let arr1=[1,2,3,4,5,6];
// let arr2=arr1;
// arr2.push(4);
// console.log(arr2);
// console.log(arr1);

// let arr1=[1,2,3,4,5,6];

// let arr2=[...arr1];   //... is the spread operator.
// arr2.push(7);
// console.log(arr2);
// console.log(arr1);

// let obj1={
//     name:"pujitha",
//     age=20,
// };
// let obj2={...obj1};
// obj2.name="mohan";
// console.log(obj2);
// console.log(obj1);

// merging of two objects


// let obj1={name:"Amen",age:20};
// let obj2={}
 
// let obj1={
//     name:"pujitha",
// };
// let obj2={
//     age=21,
// };
// let result={...obj1,...obj2};
// console.log(result);

// let numbers=[10,20,30];
// function sum(a,b,c){
//     return a*b*c;
// };
// console.log(sum(...numbers));

// let arr=[10,20,30,40];
//  let [first,second, ...rest]=[10,20,30,40,50];
//  console.log(first);
//  console.log(second);
//  console.log(...rest);


//  let user={
//     name:"pujitha",
//     age:20,
//     address:"srikakulam",
//  };
//  let {name,age,...location}=user;
//  console.log(name);
//  console.log(age);
//  console.log(location);


 // shallow vs deep copy
//  let obj1={
//     name:"pujitha",
//     age:20,
//     address:{
//         city:"srikakulam",
//         state:"andhra pradesh",
//     }
//  };

//  let obj2={...obj1};  //shallow copy
//  obj2.name="pujitha";
//  obj2.address.city="delhi";
//  console.log(obj2);

// let obj1={
//     name:"pujitha",
//     age:20,
//     address:{
//         city:"srikakulam",
//         state:"andhra pradesh",
//     }
//  };

// //let obj2=JSON.parse(JSON.stringify(obj1));  //deep copy
// let obj2=structuredClone(obj1);

// obj2.address.city="delhi";
// obj2.name="pujitha";
// console.log(obj2);
// console.log(obj1);

// function a(){
// const a=45;
// console.log(a);

//     function b(){
//         const a=34;
//         console.log(a);

//         function c(){
//             const a=15;
//             console.log(a);
//         }
//         c();
//     }
//     b();
// }
// a();
 
// var fun =()=>{
//     console.log(a);

//     var a=1;
//     var b=()=>{
//       console.log(a);
//       console.log(z);
//       function c(){
//          const a=2;
//           console.log(a);
//         }
//          c();
//      };
//      let z=3;
//      b();
// };

// let result=fun();
// console.log(result);

// function scope(){
//     if(true){
//         var x=15;
//         let y=30;
//         const z=45;
//     }
//     console.log(x);
//     console.log(y);
//     console.log(z);
// }
// scope();

// function example(){
//     var a=10;
//     function inner(){
//         var b=10;
//         console.log(a);
//         console.log(b);
//     }
//     inner();
//     //console.log(b);   //error i.r; not defined
// }
// example();

//write a function to print sum of elements in an Array;
// write a function to return wheather the number is +v3 or -ve;

// function sum(arr){
//     return arr.reduce((acc,num)=>arr+num,0);
// }
// console.log(sum([10,20,30,40]));

//maximum element in the array

// function max(arr){
//     return Math.max(...arr);
// }
// console.log(max([1,3,5,7,9,2]));

// function num(n){
//     return Math.sign(n);
// }
// console.log(num(-9));


//        NESTED OBJECTS            //




// let obj={
//     name:"pujitha",
//     age:16,
//     address:{
//         city:"srikakulam",
//         state:"andhra pradesh"
//     }
// };
// console.log(obj.name);
// console.log(obj.address.city);
// var object={...obj.address,...obj};
// console.log(object);


// let main = {
//     obj1: {
//       name: "pujitha",
//       age: "20",
//       qualification: {
//         study: "under graduate BTech student",
//         college: "AITAM",
//         location: {
//           district: "Srikakulam",
//           city: "Tekkali",
//         },
//       },
//     },
//   };
//   console.log(main);
//   console.log(main.qualification.college);  //error
let obj={
    name:"pujitha",
    age:25,
    address:{
        city:"mumbai",
        state:"maharashtra",
        pincode:400001,
    }
};
// normal method to print the object

// console.log(obj);
// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj));

// CONSTRACTOR OBJECT PRIMTING

// const obj2=new Object();
// obj2.name="pujitha";
// obj2.age=25;
// console.log(obj2);

// // using constractor function

// function details(name,age,salary){
//     this.name=name;
//     this.age=age;
//     this.salaray=salary
// }
// let details1=details("pujitha",21,50000);
// console.log(details1);


//  combining an array

// let arr1=[1,2,3];
// let arr2=[4,5,6];
//let res=arr1.concat(arr2);
//let res=arr1.join(arr2);

// let res=[...arr1,...arr2];
// console.log(res);

// let arr3=["apple","banana","orange","grapes"];
// let [first,second,third,...others]=arr3;
// console.log(first);
// console.log(second);
// console.log(third);
// console.log(others);

// let emp={
//     id=101;
//     name:"pujitha",
//     age:21,
//     salary:40000,
//     department:"IT",
// };
// let {id,name,...rest}=emp;
// console.log(id);
// console.log(name);
// console.log(rest);

// let details={
//     fname:"pujitha",
// };
// let {fname,lname="Not available"}=details;
// console.log(fname);
// console.log(lname);


// let obj1={
//     name:"pujitha",
//     age:21,
//     address:{
//         city:"srikakulam",
//         state:"andhra pradesh",
//     },
// }

// let {name,age,department,section="not available",...rest}=obj1;
// console.log(name);
// console.log(age);
// console.log(department);
// console.log(section);
// console.log(rest);

// shallow copy //method
// let obj2=obj1;
// obj2.name="pujitha";
// obj2.address.state="delhi";
// console.log(obj2);
// console.log(obj1);

//method 2
// let obj2={...obj1};
// obj2.name="pujitha";
// obj2.address.state="delhi";
// console.log(obj2);
// console.log(obj1);

//method3
// let obj2=object.assign({},obj1);
// console.log(obj2);
// obj2.name="vikas";
// obj2.address.state="delhi";
// console.log(obj2);
// console.log(obj1);
 

//deep copy

// let obj1={
//     name:"vishwa",
//     age:20,
//     address:{
//         city:"hyderabad",
//         state:"telengana",
//     }
// };

// let obj2=JSON.parse(JSON.stringify(obj1)); //deep copy
// obj2.name="vikas";
// obj2.address.city="pune";
// console.log(obj2);
// console.log(obj1);


// let obj2=structuredClone(obj1);
// obj2.name="vikas";
//  obj2.address.city="pune";
//  console.log(obj2);
//  console.log(obj1);




//api response

// let response={
//     status:200,
//     data:{
//         user:{
//             name:"vedanth",
//             age:23,
//             address:"delhi",
//         },
//     },
// };
let {data:{user:{name,age,address}}}=response;
console.log(name);
console.log(age);
console.log(address);
