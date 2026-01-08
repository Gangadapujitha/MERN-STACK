// async function greet(){
//     return "hello world";
// }
// //greet();
// greet().then(console.log);

// async function fetchData() {
//     let result=awaitPromise.reject('data error');
//     console.log(result);
// }
// fetchData();       


// function getUser(){
//     return new Promise((resolve)=>{
// setTimeout(()=>resolve("user data"),2000);
//     });
// }

// async function displayer(){
//     console.log("fetching the data please wait...");

//     let user=await getUser();
//     console.log(user);
//     console.log("data fetched successfully")
// }
// displayer();

// function getuser(){
//     return new Promise((reject)=>{
//         setTimeout(()=> reject("user data not fetched"),2000);
//     });
// }
// async function dispalyuser(){
//     console.log("fetching the data please wait..");
//     try{
//         let user=await getuser();
//         console.log(user);
//     }
//     catch(error){
//         console.error("error")
//     }
//     console.log("data fetched successfully");
// }
// dispalyuser();

// let delay=(ms)=>new Promise ((resolve)=>setTimeout(resolve,ms));
//  async function runTask()
//  {
//     console.log("Task 1 Started");
//     await delay(3000);
//     console.log("task 1 completed");
//     console.log("task 2 started");
//     await delay(2000);
//     console.log("task 2 completed");
//     console.log("task 3 started");
//     await delay(1000);
//     console.log("task 3 completed");
//  }
//  runTask();


// const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// async function runTask() {
//     const tasks = [1000, 2000, 3000];
//     for (const time of tasks) {
//     console.log(`waiting  ${time / 1000} seconds.....`);
//     await delay(time);
//     console.log("task done");
//    } 
// }
// runTask();

// async function getUserData(){
//     try{
//         const response=await fetch("https://www.geeksforgeeks.org/what-is-event-capturing/");
//         const data=await response.json();
//         console.log(data);
//     }
//     catch(error) {
//         console.error(error);
//     }
// }
// getUserData();

async function displayer(){
    try{
        const users=await fetchUsers();
        const userList=document.getElementById("user-list");
        if(userList){
            userList.innerHTML="";
            users.forEach(user=>{
                const userElemnet=document.createElement("li");
                userElemnet.className="user-card";
                userElemnet.innerHTML=
                <div class=""
                }
            })
        }
    }
}