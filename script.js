const input = document.querySelector("input");
const button = document.querySelector("button");
const para = document.querySelector("p");

button.addEventListener("click", () => {
  if (input.value === "") {
    para.textContent = "nope";
  } else {
    let spalut = input.value.split("");
    let numberss = spalut.map(Number);

    let sum = 0;
    for (let i = 0; i < numberss.length; i++) {
      sum += numberss[i];
    }
    para.textContent = sum;
  }
});

// button.addEventListener(('click'), () => plusPlus(input, para));

// let plusPlus= (num, para) => {
//   let spalut = num.value.split("");
//   let numberss = spalut.map(Number);

//   let sum = 0;
//   for (let i = 0; i < numberss.length; i++) {
//     sum += numberss[i];
//   }
//   para.textContent = sum;
// }
