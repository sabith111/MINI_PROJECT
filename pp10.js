let a = document.getElementById("nickname");

a.addEventListener("mouseover", function(){
    a.innerHTML="TOMMY";
});

a.addEventListener("mouseout", function(){
    a.innerHTML="DOG";
});

setTimeout(function(){
   alert("HERE WE GO");
},2000);