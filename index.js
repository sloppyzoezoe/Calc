const display = document.getElementById("display");

function backspace() {
    display.value = display.value.slice(0, -1);
}

function appendtodisplay(input) {
    display.value += input;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
        if (display.value == "67") {
            evil("giphy.webp")
        }
        else if (display.value == "420") {
            evil("sprigatito-pokemon.gif")
        }
        else if (display.value == "8008") {
            evil("boob.gif")
        }
        else{
            good()
        }
    }
    catch (error) {
        display.value = "Error";


    }
}
function evil(url) {
    document.querySelector('body').style = "background:url(" + url + ")"
}
function good() {
  document.querySelector('body').style = "";
}
