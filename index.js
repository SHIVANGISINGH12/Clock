let dateHTML = document.querySelector(".date");
let timeHTML = document.querySelector(".time");

function updateTime() {
  let now = new Date();
  let date = now.toLocaleDateString();
  let time = now.toLocaleTimeString();
  dateHTML.innerHTML = date;
  timeHTML.innerHTML = time;
}

updateTime();

setInterval(updateTime, 1000);
