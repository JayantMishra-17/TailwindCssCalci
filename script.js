let input = document.getElementById("inputTask");
let buttons = document.querySelectorAll("button");

let string = "";

let arr = Array.from(buttons);
arr.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let btnValue = e.target.innerHTML.trim();

    if (btnValue == "=") {
      try {
        if (btnValue !== "") {
          string = eval(string);
          input.value = string;
        }
      } catch (error) {
        input.value = "error";
        string = "";
      }
    } else if (btnValue == "AC") {
      string = "";
      input.value = string;
    } else if (btnValue == "DEL") {
      string = string.substring(0, string.length - 1);
      input.value = string;
    } else {
      string = string + btnValue;
      input.value = string;
    }
  });
});
