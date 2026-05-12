
// get timer element
let timer = document.getElementById("counter");
// get play button
const play = document.getElementById("start");

// get play again button
const playAgain = document.getElementById("playgain");

// hides playagain button
hideShow(playAgain,"none");

// inital values
let count;
let start = false;


// get all elements with class wire
let cables = document.querySelectorAll(".wire");
let cablesId= [];

// get a random cable id to defuse bomb
function generateSolucion(){
    cablesId = [];

    // store cable id in an array
    cables.forEach(cable => { 
        cablesId.push(cable.id);
    });

    // random cable solution generator
    const defuseWire = cablesId[Math.floor(Math.random() * cablesId.length)];
    
    return defuseWire;
}

// hint for right cable
function hint(wire){
    // create another array for all wires
    let possibleHints = [];
    cables.forEach(c => possibleHints.push(c.id));

    // get index of the right wire
    const index = possibleHints.indexOf(wire);
    
    // remove correct wire with that index
    if (index > -1) {
        possibleHints.splice(index, 1); 
    }

    // get random hint
    let notWire = possibleHints[Math.floor(Math.random() * possibleHints.length)];

    // concat id to get only the color text
    if(notWire)
        notWire= notWire.replace("wire-","");

    // send message with variable of hint class
    sendMessage("hint", `Hint: <br> The right wire is <span class=${notWire}>NOT ${notWire}</span> `);
    
}

// generate solution
let solutionWire = generateSolucion();

// play button click event
play.addEventListener("click", () => {
    
    if(!start){
        // call main functions mytimer and hint
        myTimer();
        start = true;
        hint(solutionWire);
        // hidde play button
        hideShow(play,"none");
    }
})

//function to show or hide element
function hideShow(elemen, display){
    elemen.style.display = display;
}
    
function myTimer() {

    // timer 30 for seconds
    let time = 30;
    // interval run every 1 sec or 1000ms
    count = setInterval(() => {
        // reduce a second
        time--;
        // if time equal 10 show rush message
        if(time <= 10) {
            sendMessage("msg","You better run!");
        }

        // display time format 00:xx or 00:0x
        timer.innerText = (time >= 10 ? "00:" + time: "00:0"+time );

        // stops when time is 0 or less (bombs explodes)
        if(time <= 0 ){
            explode();
        }
    }, 1000);
}

// funtion when bomb explodes
function explode() {
    start = false;
    // end interval
    clearInterval(count);

    // change background
    changeBackground("#DB4C40");
    // send message
    sendMessage("msg","<span class='explode'>Boom!</span>");

    //play explosion sound
    new Audio('./assets/expsound.mp3').play();
    // show play again button
    hideShow(playAgain,"block")
}

// add click event on all cables
cables.forEach(cable => {
    cable.addEventListener('click', function() {

        // ends if game is not started
        if (!start) return;

        // if the wire is correct defuse else explode
        if(cable.id === solutionWire){
            defuse();
        }
        else{
            explode();
        }
    });
});

// function when deactivated
function defuse(){
    start = false;

    // send success message 
    sendMessage("msg","<span class='defuse'>Great</span> bomb defused!");
    // changes background
    changeBackground("#89BD9E");

    //end time interval timer
    clearInterval(count);

    //play sound
    new Audio('./assets/succsound.mp3').play();

    // show alert and play again button
    hideShow(playAgain,"block");
    
}

// play again event
playAgain.addEventListener("click", () => {
    start = true;
    // initial time 30 seconds
    timer.innerHTML = "00:30";

    // change background and shows message to cut a wire
    changeBackground("white");
    
    sendMessage("msg" , "Choose the<span> wire</span> carefully!")
    // hides playagain button
    hideShow(playAgain,"none")

    // generate new solution wire and hint wire
    solutionWire = generateSolucion();
    // get hint with solution wire
    hint(solutionWire);

    // starts timer
    myTimer();
})

// function to change background
function changeBackground(color){
    document.body.style.backgroundColor = color;
}

// sends custom message for an element
function sendMessage( element, text) {
    document.getElementById(element).innerHTML = text;
}