const input = document.querySelector("input");
const button = document.querySelector("button");
const para = document.querySelector("p");

button.addEventListener("click", () => {
  if (input.value === "") {
    para.textContent = "nope";
  } else {
    let split = input.value.split("");
    let number = split.map(Number);

    // let sum = 0;
    // for (let i = 0; i < number.length; i++) {
    //   sum += number[i];
    // }
    let sum = number.reduce((acc, cur) => acc + cur,0);
    para.textContent = sum;
  }
});

// button.addEventListener(('click'), () => plusPlus(input, para));

// let plusPlus= (num, para) => {
//   let split = num.value.split("");
//   let number = split.map(Number);

//   let sum = 0;
//   for (let i = 0; i < number.length; i++) {
//     sum += number[i];
//   }
//   para.textContent = sum;
// }
