<!-- what is promises?
promises are used to handle asynchronous operations  in javascript.
they are having three response of promises:
1. pending
2.resolved
3.rejected -->

const myPromise=new Promise((resolve,reject)=>{
    let success=false;
    if(success){
        resolve("success");
    }
    else{
        reject("failed");
    }
});

//consume the promise
myPromise
.then((message)=>{
    console.log("success:",message);
})
.catch((error)=>{
    console.log("error:",error);
})
.finally(()=>{
    console.log("operation finished");
});

promise chaining

function fetchData(){
    retu2rn new Promise((resolve)=>{
        setTimeout(()=>resolve("data fetched"),2000);
    });

}
fetchData()
.then((data)=>{
    console.log(data);
    return "processing the data.....";
})
.then((message)=>{
    console.log(message);
})
.then(console.log)
.catch(console.error);

error handling

const fetchData=()=>{
return new Promise((resolve,reject)=>{
    setTimeout(()=>reject("X data not fetched"),2000);
});
};
fetchData()
.then((data)=>console.log(data))
.catch((error)=>console.log(error))
.finally(()=>console.log("operation finished"));

all promises 

const promise1=Promise.resolve("task 1 resolved");
const promise2=new Promise((resolve)=>
    setTimeout(()=>resolve("task 2 resolved"),2000)
);
const promise3=Promise.resolve("task 3 resolved");
Promise.all([promise1,promise2,promise3])
.then((result)=>console.log("all task has been:",result))
.catch((error)=>console.error(error));

Promise.allSettled

const p1=Promise.resolve("task 1 resovled");
const p2=Promise.reject("task 2 rejected");
Promise.allSettled([p1,p2])
.then((result)=>console.log(result))
.catch((error)=>console.error(error));

Promise.race

const p1=new Promise((resolve)=>
setTimeout(()=>resolve("task 1 resolved"),1000));
const p2=new Promise((resolve)=>
    setTimeout(()=>resolve("task 2 resolved"),1000)
);
Promise.race([p1,p2]).then(console.log).catch(console.error);

Promise.any
const p1=Promise.reject("task 1 rejected");
const p2=Promise.reject("task 2 rejected");
const p3=Promise.reject("task 3 rejected");
Promise.any([p1,p2,p3]).then(console.log).catch(console.error);


summary of promises
Method                    Description
promise.resolve()->Instantly resolves a promise.
promise.reject()->Instantly rejects a Promise.
Promise.all()->waits for all promises to resolve or one to reject.
Promise.allSettled()-> waits for all promises to settle (resolve/reject).
Promise.race()->resolves or rejects as soon as the first promise selltles.firstpromise.any()->

