const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const amountInput = document.querySelector(".amount");
const result = document.querySelector(".result");
const button = document.querySelector("button");

const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");

// Currency → Country code
const countryList = {
    USD: "US",
    INR: "IN",
    EUR: "EU",
    GBP: "GB",
    JPY: "JP"
};

// Update flag
function updateFlag(element, currency) {
    const code = countryList[currency];
    element.src = `https://flagsapi.com/${code}/flat/64.png`;
}

// Event listeners for flags
fromCurrency.addEventListener("change", () => {
    updateFlag(fromFlag, fromCurrency.value);
});

toCurrency.addEventListener("change", () => {
    updateFlag(toFlag, toCurrency.value);
});

// 🔥 MAIN CONVERT FUNCTION
button.addEventListener("click", async () => {
    let amount = amountInput.value;

    if (amount === "" || amount <= 0) {
        result.innerText = "Please enter valid amount";
        return;
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;

    try {
        result.innerText = "Converting...";

        // API call
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();

        const rate = data.rates[to];
        const convertedAmount = (amount * rate).toFixed(2);

        result.innerText = `${amount} ${from} = ${convertedAmount} ${to}`;
    } catch (error) {
        result.innerText = "Error fetching data";
    }
});