const swiper = new Swiper(".swiper", {
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});

let current = null; // selected text

// Draggable text
function makeDraggable(el) {
  let drag = false, offX = 0, offY = 0;

  el.onmousedown = e => {
    drag = true;
    current = el;
    offX = e.offsetX;
    offY = e.offsetY;
  };

  document.onmousemove = e => {
    if (!drag) return;
    let rect = el.parentElement.getBoundingClientRect();
    let x = e.clientX - rect.left - offX;
    let y = e.clientY - rect.top - offY;

    // stay inside parent
    x = Math.max(0, Math.min(x, rect.width - el.offsetWidth));
    y = Math.max(0, Math.min(y, rect.height - el.offsetHeight));

    el.style.left = x + "px";
    el.style.top = y + "px";
  };

  document.onmouseup = () => drag = false;
}

// Apply draggable to default texts
document.querySelectorAll(".text-box").forEach(makeDraggable);

// Font controls
document.getElementById("family").onchange = e => {
  if (current) current.style.fontFamily = e.target.value;
};
document.getElementById("size").oninput = e => {
  if (current) current.style.fontSize = e.target.value + "px";
};
document.getElementById("color").oninput = e => {
  if (current) current.style.color = e.target.value;
};

// Add new text on active slide
document.getElementById("add").onclick = () => {
  let slide = swiper.slides[swiper.activeIndex];
  let box = document.createElement("div");
  box.className = "text-box";
  box.contentEditable = "true";
  box.innerText = "New Text";
  box.style.left = "50px";
  box.style.top = "50px";
  slide.appendChild(box);
  makeDraggable(box);
  current = box;
};
