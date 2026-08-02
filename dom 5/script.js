function toSecond(){
    if(inp1.value!=""){
        inp2.value=inp1.value;
        inp1.value="";
    }
}

function backFirst(){
    if(inp2.value!=""){
        inp1.value=inp2.value;
        inp2.value="";
    }
}

function toThird(){
    if(inp2.value!=""){
        inp3.value=inp2.value;
        inp2.value="";
    }
}

function backSecond(){
    if(inp3.value!=""){
        inp2.value=inp3.value;
        inp3.value="";
    }
} 






//svetafor

var i = 0;

setInterval(function(){

    red.style.background = "gray";
    yellow.style.background = "gray";
    green.style.background = "gray";

    if(i == 0){
        red.style.background = "red";
    }
    else if(i == 1){
        yellow.style.background = "yellow";
    }
    else{
        green.style.background = "green";
    }
      i++;

    if(i == 3){
        i = 0;
    }

},1000);









//jamacuyc
setInterval(function(){

    var d = new Date();

    var h = d.getHours();
    var m = d.getMinutes();
    var s = d.getSeconds();
    if(s<10){
        s="0"+s
    }
clock.innerHTML=`${h}:${m}:${s}`


})