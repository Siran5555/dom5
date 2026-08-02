// function getUser(num){
//     return new Promise((res,rej)=>{
//         setTimeout(()=>{
//             if(num % 2 ==0){
//                 res("even number")
//             }else {
//                 rej(new Error("odd number"));
                
//             }     
//         },1000) 

//     });
// }
// getUser(10)
//     .then(function(res){
//         console.log(res)
//     })
//     .catch(function(error){
//         console.log(error);
//     });




function getUser(){
    return new Promise((res)=>{
        setTimeout(()=>res(2),1000)

        })
.then(function(result){
    console.log(result)
    return result *2
})
.then(console.log())

} 





