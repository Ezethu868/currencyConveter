//function to convert USd to ZAR
function currencyConverter() {
    const amount = document.getElementById("amount").value;
    const result = document.getElementById("result");
    const exchangeRate = 18.50; // Example exchange rate (1 USD = 18.50 ZAR)
//chck if the input is empty
    if (amount === "") {
        result.textContent = "Please enter an amount.";
        return;
    }
//check if the input is a number
    if (isNaN(amount)) {
        result.textContent = "Please enter a valid number.";
        return;
    }
 //calculate the converted amount   
    const zarAmount = amount * exchangeRate;
    result.textContent = `${amount} USD = ${zarAmount.toFixed(2)} ZAR`;
}