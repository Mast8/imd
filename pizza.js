console.log("hello");

let input = document.getElementById("input");
let output = document.getElementById("output");

// input.addEventListener("click", () => {
//     //output.innerHTML ="The daily pizza is cheese";
//     makepizza("meat", "cheese")
// });
//let pizzaTopping = Math.floor(Math.random(topping.lenght));

input.addEventListener("click",
    generateMenu
    
);
let toppings = [ "peperoni", "apple", "onions", "chicken", "brocoli","peper"];
function orderPizza (){
    
    let toppings = [ "peperoni", "apple", "onions", "chicken", "brocoli","peper"];
    let index = Math.floor(Math.random() * toppings.length);
    makepizza("meat",toppings[index]);
}

function makepizza(crust, topping){
    let pizzaCrust = crust;
    //let pizzaTopping = Math.random(topping.lenght);

    output.innerHTML = `The pizza of the day is ${pizzaCrust} with ${topping}`; 
}

class Pizza {
    constructor (){
        this.crust = "New York style";
        this.topping = toppings[Math.floor(Math.random() * toppings.length)];
    }
    
    describe(){
        return `${this.crust} with ${this.topping}`;
    }
};

function generateMenu(){
    const days = ["Wensday", "thursday","friday","sunday","Monday"]
    let html = "";
    for(let i =0 ;i<5 ;i++){
        const pizza = new Pizza();
        html += `<p><strong>${days[i]} </strong> the pizza of the day is:
        ${pizza.describe()}</p>`
    }
    output.innerHTML = html;
}