const gridContainer = document.querySelector(".gridContainer");
let numberOfCells = 64;

const cellsButton = document.querySelector("#cellsButton");
const solidButton = document.querySelector("#solidButton");
const clearButton = document.querySelector("#clearButton");

drawCells(numberOfCells);

//RESET BUTTON EVENT:
cellsButton.addEventListener("click", (event) => {
      numberOfCells = Math.trunc(+prompt("Set the new number, it must be lower than 10:"));//Ask user for the new cells number

      if(Number.isInteger(numberOfCells) && numberOfCells**2 <=100 && numberOfCells && numberOfCells>0){//check if the input is correct
        document.querySelector(".gridContainer").remove();
        cellsButton.querySelector(".strongBTN").textContent = "▦ N° Celdas " + numberOfCells + " x " + numberOfCells;
        drawCells(numberOfCells**2);//Draw the cells
      }else{
        alert("You set a wrong number.")
      }
});

//RAINBOW EFFECT:
let gameMode = "solid";

solidButton.addEventListener("click", (event) => {
    if(gameMode == "solid"){
        gameMode = "rainbow";
        solidButton.textContent = "🎨 MODE: Rainbow";
    }else{
        gameMode = "solid";
        solidButton.textContent = "🎨 MODE: Solid";
    }
});

//CLEAR EFFECT:
clearButton.addEventListener("click", (event) => {
    const gridContainer = document.querySelector(".gridContainer");//GET gridContainer
    const allCells = gridContainer.querySelectorAll("cell");//GET ALL CELLS
    console.log(allCells);
    allCells.forEach(cell => {
        cell.style.backgroundColor = "rgba(0,0,0,1)";
        cell.style.opacity = "0.1";
    });
});

//Function drawCells:
function drawCells(cellToDraw){
    //First create the gridContainer and add it into the gameContainer
    const gridContainer = document.createElement("gridContainer");//Create gridContainer
    gridContainer.classList.add("gridContainer"); // Add classes
    document.querySelector(".gameContainer").appendChild(gridContainer);// Add gridContainer to the gameContainer

    //Now let's create cells and put them into the gridContainer:
    for(let i = 0; i < cellToDraw; i++){
        let cell = document.createElement("cell");// Create cell
        cell.classList.add("cell", "cellHovered"); // Add classes
        cell.style.flex = "1 0 calc("+(100/Math.sqrt(cellToDraw))+"%)";
        gridContainer.appendChild(cell);// Add cell to the container

        //Add hover event:
        cell.addEventListener('mouseenter', () => {
            if(+cell.style.opacity<1){//Only increase opacity if it is lower than 1
                cell.style.opacity = "" + (+cell.style.opacity + 0.1);

                //Check if RAINBOW is active:
                if(gameMode=="rainbow"){
                    cell.style.backgroundColor = "rgb("+Math.random()*256+","+Math.random()*256+","+Math.random()*256+")";
                }else{
                    cell.style.backgroundColor = "rgb(0,0,0)";
                }
            }
        });
    }
}
