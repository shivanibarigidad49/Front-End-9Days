let value = document.getElementById("Counter-value-id");
console.log(value);

let Count = 0;

function increment() {
  Count = Count + 1;
  value.textContent = Count;
}

function decrement() {
  Count = Count - 1;
  value.textContent = Count;
}

function reset() {
  value.textContent = 0;
}
      