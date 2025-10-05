const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg p");
const swapIcon = document.querySelector(".dropdown i");

for(let select of dropdowns){
    for( CurrCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText=CurrCode;
    newOption.value=CurrCode;
    if (select.name ==="from" && CurrCode ==="USD"){
        newOption.selected="selected";
    }else if(select.name ==="to" && CurrCode ==="INR"){
        newOption.selected="selected";
    }
    select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;

};

swapIcon.addEventListener("click", () => {
    let tempCode = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = tempCode;

    updateFlag(fromCurr);
    updateFlag(toCurr);

    getExchangeRate();
});

const getExchangeRate =async()=>{
    let amount=document.querySelector(".amount input");
    let amtValue=amount.value;
    if(amtValue==="" || amtValue<1){
        amtValue=1;
        amount.value="1";
    }
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    try {
    let response=await fetch(URL);
    let data=await response.json();
    console.log(data);
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    let finalAmount=amtValue*rate;
    msg.innerText=`${amtValue}${fromCurr.value}=${finalAmount}${toCurr.value}`;
    }catch (error) {
    msg.innerText = "An error occurred.";
        console.error("Failed to fetch exchange rate:", error);
    }
};
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    getExchangeRate();
});

window.addEventListener("load",()=>{
    getExchangeRate();
});