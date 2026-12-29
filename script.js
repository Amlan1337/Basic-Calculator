let s="";
let btn1=document.querySelector("#btn1");
let btn2=document.querySelector("#btn2");
let btn3=document.querySelector("#btn3");
let btn4=document.querySelector("#btn4");
let btn5=document.querySelector("#btn5");
let btn6=document.querySelector("#btn6");
let btn7=document.querySelector("#btn7");
let btn8=document.querySelector("#btn8");
let btn9=document.querySelector("#btn9");
let btnm=document.querySelector("#btnmi");
let btna=document.querySelector("#btnpl");
let btne=document.querySelector("#btneq");
let btn0=document.querySelector("#btn0");
let btnd=document.querySelector("#btndot");
let btnmul=document.querySelector("#mul");
let btndiv=document.querySelector("#d");
let btnac=document.querySelector("#b1");
let btnba=document.querySelector("#b2");
let btnper=document.querySelector("#b3");
let o=document.querySelector("#o");
btn1.onclick=()=>{
    if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s+"1"
    o.value=s;}


}
btn2.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"2"
    o.value=s;


}
btn3.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"3"
    o.value=s;


}
btn4.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"4"
    o.value=s;


}
btn5.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"5"
    o.value=s;


}
btn6.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"6"
    o.value=s;


}
btn7.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"7"
    o.value=s;


}
btn8.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"8"
    o.value=s;


}
btn9.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"9"
    o.value=s;


}
btn0.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"0"
    o.value=s;


}
btnm.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    s=s+"-"
    o.value=s;


}
btna.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s+"+"
    o.value=s;}


}
btnd.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s+"."
    o.value=s;
    }

}
btne.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=eval(s)
    
    o.value=eval(s);}


}
btnmul.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s+"*"
    o.value=s;}


}
btndiv.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s+"/"
    o.value=s;}


}
btnac.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=""
    o.value=s;}


}
btnba.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s.slice(0,-1);
    o.value=s;}


}
btnper.onclick=()=>{
     if(s.length>38){
        alert("Limit reached")
    }
    else{
    s=s+'/100'
    o.value=s;}


}

