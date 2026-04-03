

const dropdownSelect=document.querySelectorAll(".dropdown select");

const btn =document.querySelector("form button");
const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies/eur.json";


for(let select of dropdownSelect)
    {
        for(let code in countryList)
        {
            let newOption=document.createElement("option");
            newOption.innerText=code;
            newOption.value=code;
            if(select.name==="from" && code==="USD")
            {
                newOption.setAttribute("selected","");
            }
             if(select.name==="to" && code==="INR")
            {
                newOption.setAttribute("selected","");
            }
            select.appendChild(newOption);
        }
        select.addEventListener("change",(e)=>{
            updateFlag(e.target);
        });

    }
const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/shiny/64.png`;
    element.parentElement.querySelector("img").setAttribute("src",newSrc);




}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = 1;
    }

    let fromCurrency = document.querySelector(".from select").value;
    let toCurrency = document.querySelector(".to select").value;

    const response = await fetch(BASE_URL);
    const data = await response.json();

    // Rates from EUR
    let rateTo = data.eur[toCurrency.toLowerCase()];
    let rateFrom = data.eur[fromCurrency.toLowerCase()];

    // 🔥 MAIN FORMULA
    let finalRate = rateTo / rateFrom;

    let totalExchangedAmount = (amtVal * finalRate);

    let exchangeResult = document.querySelector(".msg");

    exchangeResult.innerText = `${amtVal} ${fromCurrency} = ${totalExchangedAmount} ${toCurrency}`;
});

window.addEventListener("load", () => {
     
    btn.click();
});
