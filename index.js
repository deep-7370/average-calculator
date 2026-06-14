function calculateAverage() {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let num3 = Number(document.getElementById("num3").value);

    let average = (num1 + num2 + num3) / 3;

    document.getElementById("avg").value = average.toFixed(2);
}