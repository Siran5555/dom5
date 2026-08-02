

// function fib(n){
//     if(n<=1)
//         return n;
//     return fib(n-1)+ fib(n-2);
// }
// console.log(fib(9));



// function all(n){
//     function fib(n){
//         if(n<=1){
//               return n
//        }         
//           return fib(n-1)+ fib(n-2)
//    }
//   let str= " ";
//      for(let i = 0; i <= n; i++){
// str+=" "+fib(i)
//      }     
//     return str;
// }
// console.log(all(7))



// let arr =[1,4,[5,7,[8,15,[12,14,],55,19,],1,1,81,71,],2]




function log (item ){
    console.log(item)
}
function process(data,func){
     for(let i = 0; i<data.length; i++){
         func(data[i])
     }
}
process([8,15,2],log)