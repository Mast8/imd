// gets the id burger and menu
let burger = document.getElementById("burger");
let drawer = document.getElementById("menu");

// event when the element burger is clicked
burger.addEventListener("click", () =>
    {
        //conditional compares if  drawer value is open
        if( drawer.classList.value === "open"){
            // if is open removes the class open and adds class closed 
            drawer.classList.remove("open");
            drawer.classList.add("closed");
            // return svg to initial position 
            burger.classList.remove("rotate");
        }
        // happens when value is not equal to open
        else {
            // element drawer adds class open and removes closed
            drawer.classList.add("open");
            drawer.classList.remove("closed");
            
            // rotates svg
            burger.classList.add("rotate");
        }
       
    }
)