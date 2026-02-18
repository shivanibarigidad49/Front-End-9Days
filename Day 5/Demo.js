let h1tag = document.getElementById("main-heading");
console.log(h1tag);
let buttontag = document.getElementById("button-id");

function change(){
    h1tag.textContent="good evening";
    h1tag.style.color="blue";
    buttontag.classList.add("abc");
}

function Goback(){
    h1tag.textContent="Hello world";
    h1tag.style.color="#000";
    buttontag.classList.remove("abc");

}

