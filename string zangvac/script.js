var str = "Es sirum em cragravorel"
console.log(str.length)

console.log(str.toUpperCase())

console.log(str.lastIndexOf("g"))

console.log(str.lastIndexOf("o"))

console.log(str.split(" "))





let a = ["john","JACOB","jinGleHeimer","schmidt"]
let newNames = a.map(name =>name[0].toUpperCase()+name.slice(1));
console.log(newNames);


// 1.3-?


// function func(x,y){
// let a= x.indexOf(y)
// let b =[]
// while(a!=-1){
//     b.push(a)
//     a=x.indexOf(y,a+1)
// }
// return b
// }
// console.log(func("abcabcabc","abc"))






// var string = prompt();
// function simetric(str){
//     return str === str.split(' ').reverse().join(' ');
// }
// console.log(simetric(str));


// function name(){
//     let a =prompt("Mutqagreq anun@");
//     let b =prompt("Mutqagreq azganun@");
//     let c =prompt("Mutqagreq hayranun@");
//     return anun + " " + " " + " " ;
// }
// console.log(name());




var students = ["Տիգրան","Սամվել","John"];
var a ="Ա"//1377,1329
var b ="Ֆ"//1414,1366
console.log(a.charCodeAt(0))
console.log(b.charCodeAt(0))
for(var i = 0; i<students.length; i++){
	for(var j = 0; j<students[i].length; j++){
		if(students[i].charCodeAt(j)>=1329 && students[i].charCodeAt(j)<=1414 ){
			console.log(students[i]);
			break;
		}
	}
}