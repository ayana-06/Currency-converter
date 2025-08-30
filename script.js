const base_url = "https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".dropdown select[name='from']");
const toCurr = document.querySelector(".dropdown select[name='to']");

const msg = document.querySelector(".msg");
let i = 0;
for (let select of dropdowns) {
    for (code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        select.append(newOption);
        if (select.name == "from" && code === "USD")
            newOption.selected = "selected";
        else if (select.name == "to" && code === "INR")
            newOption.selected = "selected";
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });

}

document.addEventListener("load", () => {
    updateExchangeRate();
})



const updateFlag = (element) => {
    let code = element.value;
    let cc = countryList[code];
    let newsrc = `https://flagsapi.com/${cc}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
}

const updateExchangeRate = async (evt) => {

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    const URL = `${base_url}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    console.log(rate);
    let f = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${f} ${toCurr.value}`;

};

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});
window.addEventListener("load", () => {
    updateExchangeRate();
});