function bmi() {
  
  const mark = {
    fullName: "Mark Miller",
    mass: 78,
    height: 1.69,
    calcBMI: function () {
      this.bmi = this.mass / (this.height * this.height);
      return this.bmi;
    }
  }
  
  const john = {
    fullName: "John Smith",
    mass: 92,
    height: 1.95,
    calcBMI: function () {
      this.bmi = this.mass / (this.height * this.height);
      return this.bmi;
    }
  }
  
  mark.calcBMI();
  john.calcBMI();
  console.log(`${mark.fullName}: Mass: ${mark.mass}kg, Height: ${mark.height}m, BMI: ${mark.bmi}`);
  console.log(`${john.fullName}: Mass: ${john.mass}kg, Height: ${john.height}m, BMI: ${john.bmi}`);
  
  if (mark.bmi > john.bmi) {
    console.log(`${mark.fullName}'s BMI (${mark.bmi}) is higher than ${john.fullName}'s BMI (${john.bmi})`)
  } else if (john.bmi > mark.bmi) {
    console.log(`${john.fullName}'s BMI (${john.bmi}) is higher than ${mark.fullName}'s BMI (${mark.bmi})`)
  }
}

// ----------------------------------------------------------------
const myArr = [];

// ADDING TASK - START
function addTask() {
  const taskInput = $('input[type="text"]');
  const taskText = taskInput.val().trim(); 
  // Check if the input is not empty
  if (taskText !== '') {
    // 2. ADD THE TEXT TO THE ARRAY (keep this for tracking)
    myArr.push(taskText);
    // 3. DISPLAY THE TEXT IN THE DOM
    // A. Create the element for the 'X' button
    const cancelButton = $('<p>')
    .addClass('cancel') // Add the class "cancel"
    .text('X'); // Set the text content to "X"
    // B. Create the new list item element
    const newListItem = $('<li>').text(taskText + " "); // Add the task text and a space
    // C. Append the cancel button (P tag) to the list item (LI)
    newListItem.append(cancelButton);
    // D. Append the complete list item to the <ul> container
    $("#task-container").append(newListItem);
    // E. Attach the click handler to the newly created 'X' button
    // When 'X' is clicked, run the removeTask function
    cancelButton.click(removeTask);
    // (Optional): Clear the input field after adding the task
    taskInput.val('');
  }
}
// ADDING TASK - END

// PRESS ENTER INSTED OF CLICKING THE BTN - START
function pressEnter() {
  if (event.which === 13) {
    // Prevent the default browser action (like submitting a form)
    event.preventDefault(); 
    // Call the addTask function to process the input
    addTask();
  }
}
// PRESS ENTER INSTED OF CLICKING THE BTN - END

// CLICK ON "X" TO REMOVE TASK - START
function removeTask() {
  // 1. Get the parent <li> element of the clicked 'X' button
  const listItemToRemove = $(this).parent('li');
  // 3. Remove the <li> element from the DOM
  listItemToRemove.remove();
}
// CLICK ON "X" TO REMOVE TASK - END

// ----------------------------------------------------------------

/* INIT */
function init () {
  bmi();
  $("#btn").click(addTask);
  $('input[type="text"]').keypress(pressEnter);
};

$(document).ready(init);