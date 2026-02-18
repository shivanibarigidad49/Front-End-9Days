let redlight = document.getElementById("red-light-id");
console.log(redlight);
let yellowlight = document.getElementById("yellow-light-id");

let greenlight = document.getElementById("green-light-id");


function stop(){
    redlight.style.backgroundColor="red";
    console.log(redlight);
    yellowlight.style.backgroundColor="#fff";
    greenlight.style.backgroundColor="#fff";
}


function Ready(){
      redlight.style.backgroundColor="#fff";
    console.log(redlight);
    yellowlight.style.backgroundColor="yellow";
    greenlight.style.backgroundColor="#fff";
 
}

 function Go(){
       redlight.style.backgroundColor="#fff";
    console.log(redlight);
    yellowlight.style.backgroundColor="#fff";
    greenlight.style.backgroundColor="green";
}