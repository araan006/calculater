const display = document.getElementById("display");

//to get value
function appendToDisplay(input)
{
  display.value += input;
}

// clear input
function clearDisplay()
{
  display.value = "";
}

//for calculation
function calculate()
{
  display.value = eval(display.value);
}
//delete one by one
function remove()
{
  display.value = display.value.slice(0,-1);
}