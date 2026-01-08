// function print()
// {
//     let a=5;
//     var b=10;
//     console.log(a);
//     console.log(b);
// }
// print();
// //console.log(a);    //error
// //console.log(b);   //error


//        global variable       //


// var c=10;
// {
//     console.log(c);
//     let d=5;
//     console.log(d);
//     //c=93;
// }
// //console.log(c);


// let a=10;
// function outer() {
//     function inner(){
//         console.log(a);
//     }
//     inner();
// }
// outer();

// function outer(){
//     let count=0;
//     return function(){
//         count++;
//         console.log(count);
//     };
// }
// let counter = outer();
// counter();
// counter();
// counter();

function outerfuncvartion(){
    var a=10;
    function innerfunction(){
        console.log(a);
    }
    return innerfunction();
}
var output=outerfunction();
//console.log(output);
output();