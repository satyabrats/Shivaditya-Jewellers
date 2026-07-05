/*==================================================
        SHIVADITYA JEWELLERS
        GOLD & SILVER RATE DATA
==================================================*/

const rateData = {

    store: {
        name: "Shivaditya Jewellers",
        city: "Gorakhpur"
    },

    updated: {
        date: "04 July 2026",
        time: "10:30 AM"
    },

    gold: {

        "22k": {
            name: "22K Gold",
            purity: "91.6%",
            change: 150,

            rates: {
                "1g": 9300,
                "8g": 74400,
                "10g": 93000,
                "100g": 930000
            }

        },

        "24k": {
            name: "24K Gold",
            purity: "99.9%",
            change: 180,

            rates: {
                "1g": 10150,
                "8g": 81200,
                "10g": 101500,
                "100g": 1015000
            }

        }

    },

    silver: {

        name: "Silver",

        purity: "99.9%",

        change: 2,

        rates: {

            "1g": 118,

            "10g": 1180,

            "100g": 11800,

            "1kg": 118000

        }

    },

    market: {

        trend: "Bullish",

        status: "Open",

        message: "Gold and Silver prices are showing positive movement today."

    }

};


/*==================================================
        TABLE DATA
==================================================*/

const goldTableData = [

    {
        weight: "1 Gram",
        gold22: rateData.gold["22k"].rates["1g"],
        gold24: rateData.gold["24k"].rates["1g"]
    },

    {
        weight: "8 Gram",
        gold22: rateData.gold["22k"].rates["8g"],
        gold24: rateData.gold["24k"].rates["8g"]
    },

    {
        weight: "10 Gram",
        gold22: rateData.gold["22k"].rates["10g"],
        gold24: rateData.gold["24k"].rates["10g"]
    },

    {
        weight: "100 Gram",
        gold22: rateData.gold["22k"].rates["100g"],
        gold24: rateData.gold["24k"].rates["100g"]
    }

];


const silverTableData = [

    {
        weight: "1 Gram",
        price: rateData.silver.rates["1g"]
    },

    {
        weight: "10 Gram",
        price: rateData.silver.rates["10g"]
    },

    {
        weight: "100 Gram",
        price: rateData.silver.rates["100g"]
    },

    {
        weight: "1 Kilogram",
        price: rateData.silver.rates["1kg"]
    }

];
/*==================================================
        SHIVADITYA JEWELLERS
        GOLD RATE PAGE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initGoldRatePage();

});

/*==================================================
        PAGE INITIALIZER
==================================================*/

function initGoldRatePage(){

    renderHeroTicker();

    renderRateCards();

    renderGoldTable();

    renderSilverTable();

    renderLastUpdated();

    initTabs();

}
/*==================================================
        FORMAT CURRENCY
==================================================*/

function formatCurrency(value){

    return "₹" + Number(value).toLocaleString("en-IN");

}

/*==================================================
        HERO LIVE TICKER
==================================================*/

function renderHeroTicker(){

    document.getElementById("ticker22").textContent =
        formatCurrency(rateData.gold["22k"].rates["1g"]);

    document.getElementById("ticker24").textContent =
        formatCurrency(rateData.gold["24k"].rates["1g"]);

    document.getElementById("tickerSilver").textContent =
        formatCurrency(rateData.silver.rates["1g"]);

    document.getElementById("tickerUpdate").textContent =
        `${rateData.updated.date} | ${rateData.updated.time}`;

}

/*==================================================
        TODAY RATE CARDS
==================================================*/

function renderRateCards(){

    /*------------- 22K ----------------*/

    document.getElementById("gold22Price").textContent =
        formatCurrency(rateData.gold["22k"].rates["1g"]);

    document.getElementById("gold22Change").textContent =
        "+₹" + rateData.gold["22k"].change;

    /*------------- 24K ----------------*/

    document.getElementById("gold24Price").textContent =
        formatCurrency(rateData.gold["24k"].rates["1g"]);

    document.getElementById("gold24Change").textContent =
        "+₹" + rateData.gold["24k"].change;

    /*------------- Silver ----------------*/

    document.getElementById("silverPrice").textContent =
        formatCurrency(rateData.silver.rates["1g"]);

    document.getElementById("silverChange").textContent =
        "+₹" + rateData.silver.change;

    document.getElementById("silverKgPrice").textContent =
        formatCurrency(rateData.silver.rates["1kg"]);

}
/*==================================================
            GOLD RATE TABLE
==================================================*/

function renderGoldTable(){

    const table=document.getElementById("goldRateTable");

    table.innerHTML="";

    goldTableData.forEach(item=>{

        table.innerHTML+=`
            <tr>

                <td>${item.weight}</td>

                <td>${formatCurrency(item.gold22)}</td>

                <td>${formatCurrency(item.gold24)}</td>

            </tr>
        `;

    });

}

/*==================================================
            SILVER RATE TABLE
==================================================*/

function renderSilverTable(){

    const table=document.getElementById("silverRateTable");

    table.innerHTML="";

    silverTableData.forEach(item=>{

        table.innerHTML+=`

            <tr>

                <td>${item.weight}</td>

                <td>${formatCurrency(item.price)}</td>

            </tr>

        `;

    });

}

/*==================================================
            LAST UPDATED
==================================================*/

function renderLastUpdated(){

    const updated=
    `${rateData.updated.date} • ${rateData.updated.time}`;

    document.getElementById("lastUpdated").textContent=updated;

}

/*==================================================
            TAB SWITCHING
==================================================*/

function initTabs(){

    const buttons=document.querySelectorAll(".tab-btn");

    const contents=document.querySelectorAll(".tab-content");

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            buttons.forEach(btn=>btn.classList.remove("active"));

            contents.forEach(content=>
                content.classList.remove("active")
            );

            button.classList.add("active");

            document
            .getElementById(button.dataset.tab)
            .classList.add("active");

        });

    });

}