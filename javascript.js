const body = document.querySelector("body");
let opacity = 0;

const createGrid = function (velikost = 16) {
  for (let i = 0; i < velikost; i++) {
    const div = document.createElement("div");
    div.className = "line";
    for (let j = 0; j < velikost; j++) {
      const box = document.createElement("div");
      box.className = "box";
      box.setAttribute(
        "style",
        `height:${(752 - velikost * 2) / velikost}px; width:${
          (752 - velikost * 2) / velikost
        }px`
      );
      colorBox(box);
      div.appendChild(box);
    }
    body.appendChild(div);
  }
};

const removeGrid = function () {
  const lines = document.querySelectorAll(".line");
  for (let line of lines) {
    body.removeChild(line);
  }
};

const colorBox = function (box) {
  const randomNumer = function () {
    return Math.floor(Math.random() * 256);
  };
  box.addEventListener("mouseover", (e) => {
    if (opacity <= 1) {
      opacity += 0.1;
    }
    box.style.backgroundColor = `rgba(${randomNumer()},${randomNumer()},${randomNumer()},${opacity})`;
  });
};

const resetBtn = function () {
  const resetBtn = document.createElement("button");
  resetBtn.textContent = "RESET";
  resetBtn.style.marginBottom = "20px";
  body.appendChild(resetBtn);
  resetBtn.addEventListener("click", () => {
    let velikost;
    do {
      velikost = prompt("Jak velky grid?");
    } while (!Number.isInteger(velikost) && (+velikost > 100 || +velikost < 1));
    removeGrid();
    createGrid(+velikost);
  });
};

resetBtn();
createGrid();
