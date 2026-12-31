# Etch-a-Sketch

1. Select the grid container from the HTML document.
2. Initialize the number of cells to 64.
3. Select the "cellsButton" button from the HTML document.
4. Select the "solidButton" button from the HTML document.
5. Select the "clearButton" button from the HTML document.

// RESET BUTTON EVENT:
6. When the cells button is clicked:
    6.1. Ask the user to enter the new number of cells per side.
    6.2. Convert the input into an integer.

    6.3. Check if the input is valid:
        - The input must be an integer.
        - The square of the input must not exceed 100.
        - The input must be greater than zero.

    6.4. If the input is valid:
        - Remove the existing grid container.
        - Update the cells button text with the new grid dimensions.
        - Draw a new grid using the square of the input as the total number of cells.

    6.5. Otherwise:
        - Display an error message informing the user that the number is invalid.

// RAINBOW EFFECT:
7. Initialize the game mode as "solid".

8. When the solid button is clicked:
    8.1. Check the current game mode.

    8.2. If the current mode is "solid":
        - Change the game mode to "rainbow".
        - Update the button text to "MODE: Rainbow".

    8.3. Otherwise:
        - Change the game mode to "solid".
        - Update the button text to "MODE: Solid".

// CLEAR EFFECT:
9. When the clear button is clicked:
    9.1. Select the grid container from the HTML document.
    9.2. Select all cells inside the grid container.
    9.3. For each cell:
        - Reset its background color to black.
        - Set its opacity to 0.1.

// DRAW CELLS FUNCTION:
10. Define a function called "drawCells" that receives the number of cells to draw.

    10.1. Create a new grid container.
    10.2. Add the grid container class to the new element.
    10.3. Append the grid container to the game container.

    10.4. Repeat for each cell to be created:
        - Create a new cell element.
        - Add the "cell" and "cellHovered" classes.
        - Set the cell's flex property to distribute all cells evenly in the grid.
        - Append the cell to the grid container.

        10.5. Add a mouseenter event to each cell:
            - Check if the cell's opacity is lower than 1.
            - If true, increase its opacity by 0.1.

            - Check the current game mode:
                - If the mode is "rainbow":
                    - Set the cell's background color to a random RGB color.
                - Otherwise:
                    - Set the cell's background color to black.
