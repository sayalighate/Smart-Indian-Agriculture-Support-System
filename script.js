function recommendCrop() {
    let season = document.getElementById("season").value;
    let soil = document.getElementById("soil").value;

    let result = document.getElementById("result");

    if (season === "kharif" && soil === "alluvial") {
        result.innerText = "Recommended Crops: Rice, Sugarcane";
    } else if (season === "rabi" && soil === "black") {
        result.innerText = "Recommended Crops: Wheat, Gram";
    } else if (season === "zaid") {
        result.innerText = "Recommended Crops: Watermelon, Cucumber";
    } else {
        result.innerText = "Please select valid options.";
    }
}

function calculateProfit() {
    let land = document.getElementById("land").value;
    let cost = document.getElementById("cost").value;
    let income = document.getElementById("income").value;

    let profit = income - (land * cost);

    document.getElementById("profit").innerText =
        profit >= 0 ? "Profit: ₹" + profit : "Loss: ₹" + profit;
}

function calculateLoss() {
    let condition = document.getElementById("rainCondition").value;
    let income = document.getElementById("expectedIncome").value;

    let percent = condition === "heavy" ? 40 : condition === "low" ? 50 : 0;
    let loss = (income * percent) / 100;

    document.getElementById("lossResult").innerText =
        percent === 0 ? "No crop loss due to normal rainfall." :
        "Estimated Crop Loss: ₹" + loss;
}
