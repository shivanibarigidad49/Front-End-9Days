let inputvalue = document.getElementById("userinputvalueid");
console.log(inputvalue);

let status1 = document.getElementById("statusid");
console.log(status1);

let RandomNumber = Math.ceil(Math.random() * 20);
console.log(RandomNumber);

function check() {
  if (inputvalue.value == "") {
    alert("please enter any value");
  } else {
    let uservalue = parseInt(inputvalue.value);
    if (uservalue === RandomNumber) {
      status1.textContent = "status: you are the winner";
    } else if (uservalue > RandomNumber) {
      status1.textContent = "status: you number is large";
    } else if (uservalue > RandomNumber) {
      status1.textContent = "status: you number is low";
    }
  }
}
