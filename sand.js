let output = document.getElementById("output");
let input = document.getElementById("input");
let toggle = 0; 

let message = "hello world";
console.log(message);
output.innerHTML = message;

/*
input.addEventListener("click", () => {
    //message = "good bye";
    //output.innerHTML = message;
    turnOn();
}
);*/
input.addEventListener("click", turnOn);

function turnOn () {
    if(toggle == 0 ){
        message = "goodbye";
        toggle= 1;
    }else {
        message = "hello";
        toggle = 0;
    }
    output.innerHTML = message;
}