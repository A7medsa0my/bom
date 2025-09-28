// BOM == browser object model
// Window  

// var x = window.innerWidth;
// var r = window.innerHeight;

// document.querySelector("#demo").innerHTML="your width is"+ x + "your height is"+ r;
// document.querySelector("#demo").style.width = window.innerWidth+"px";

// // =====================================================
// =====================================================

// scrollY

window.addEventListener("scroll",function(){

var scroolvalue = this.window.scrollY;
var navbar = this.document.querySelector(".navbar");
if(scroolvalue>400){
    navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-primary")
}else{
    navbar.setAttribute("class","navbar navbar-expand-lg navbar-dark bg-danger")
}
})

// ==================================================================
// ==================================================================

// Location
// function getData(){
//     window.location.href="https://www.facebook.com";
// }

// document.querySelector("#demo").innerHTML=window.location.href;
// document.querySelector("#demo").innerHTML=window.location.protocol;

// if(x!="http:"){
    //     document.body="";
    //     window.close();
    // }
    // var x=document.querySelector("#demo").innerHTML=window.location.port;

// ==========================================================================
// ==========================================================================
// ==========================================================================

// Navigator
// var x=navigator.appVersion; معلومات عن نظام التشغيل 

//  var x=document.querySelector("#demo").innerHTML=navigator.platform;

// var x =document.querySelector("#demo").innerHTML=navigator.appName;

// navigator.appName="Abdulrahaman";

// document.querySelector("#demo").innerHTML=navigator.javaEnabled;

// document.querySelector("#demo").innerHTML=navigator.cookieEnabled;

// =======================================================================
// =======================================================================
// =======================================================================

// setInterval();

var lion = setInterval(Time,1000);
function Time(){
    var date =new Date();
    document.querySelector("#demo").innerHTML=date;
}


// ============================================================
// ============================================================

// setTimeOut

// function getData(){
//     alert(123);
// }

