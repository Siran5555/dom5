let a = prompt("Type hello")
try{
    
   if(a!=="Type hello"){
    throw new Error("Oops you didnt type hello")
   }      
   
 }catch(e){
    console.log(e.message)
 }finally{
    console.log("Thenk you for playing")
}






let arr =[1,4,true,8,'hello']
for(var i=0;i<arr.length;i++){
  try{
    if(typeof arr[i]=="boolean"){
      throw new Error('Oops this item is boolean ')
    }
    if (typeof arr[i] == "string") {
  throw new Error('Oops this item is string ')
}
}catch(e){
  console.error(e.message)
}
  }






let a = prompt("nermucel dzer tariqy")
 try{
   if(a<18){
    throw new Error("Tuylatreli mutqy 18 ic bardzr")
   }      
   
 }catch(e){
    console.log(e.message)
 }finally{
    console.log("Zder mutqy hastatvel e")
}








function func(a){
   if(typeof a=="number"){
    throw new Error("Xndrum enq tiv chnermucel")
   }
   return a.toUpperCase()      
}
    try{
       console.log( func(156))
    }catch(e){
        console.error(e)
    }finally{
console.log("Thenk you for playing")
 
        }

 



        
let a = prompt("grel tiv")
function func(){
if(a%10!==5){
throw new Error("tivy chi verjanum 5 ov")
    }else{
       console.log( a*a)
    }

}

 try{
func(a)
 }catch(e)
 {
    console.log(e.message)
}




