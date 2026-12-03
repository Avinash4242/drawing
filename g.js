const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const colorInput = document.getElementById("color");
const sizeInput = document.getElementById("size");
const penBtn = document.getElementById("pen");
const eraserBtn = document.getElementById("eraser");
const clearBtn = document.getElementById("clear");

let drawing = false;
let erasing = false;

canvas.addEventListener("mousedown", function (e) {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener("mousemove", function (e) {
  if (!drawing) return;

  ctx.lineWidth = sizeInput.value;
  ctx.lineCap = "round";
  ctx.strokeStyle = erasing ? "white" : colorInput.value;

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

canvas.addEventListener("mouseup", function () {
  drawing = false;
});

canvas.addEventListener("mouseleave", function () {
  drawing = false;
});

penBtn.addEventListener("click", function () {
  erasing = false;
});

eraserBtn.addEventListener("click", function () {
  erasing = true;
});

colorInput.addEventListener("input", function () {
  erasing = false;
});

clearBtn.addEventListener("click", function () {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
