function generateRandom() {
  const min = parseInt(document.getElementById("min").value);
  const max = parseInt(document.getElementById("max").value);
  const output = document.getElementById("output");

  if (isNaN(min) || isNaN(max)) {
    alert("Please enter both values");
    return;
  }

  if (min > max) {
    alert("Min value should be less than Max value");
    return;
  }

  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  output.textContent = randomNumber;
}
