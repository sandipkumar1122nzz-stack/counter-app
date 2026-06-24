const mainvalue = document.querySelector("#counter");
let count = 0;

document.querySelector("#increase-btn").addEventListener("click", () => {
    count = count + 1;
    mainvalue.innerText = count;
});

document.querySelector("#decrease-btn").addEventListener("click", () => {
    count = count - 1;
    mainvalue.innerText = count;
});

document.querySelector(".color2").addEventListener("click", () => {
    count = 0;
    mainvalue.innerText = count;
});
