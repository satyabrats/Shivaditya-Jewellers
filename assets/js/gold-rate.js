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
/*==================================================
            PRICE CALCULATOR
==================================================*/

function calculatePrice(){

    const metal=document.getElementById("metalType").value;

    const weight=parseFloat(
        document.getElementById("weightInput").value
    );

    const makingPercent=parseFloat(
        document.getElementById("makingCharge").value
    ) || 0;

    if(isNaN(weight) || weight<=0){
           showToast("Please enter valid weight.","error");

        return;

    }

    let rate=0;
    let metalName="";

    switch(metal){

        case "gold22":

            rate=rateData.gold["22k"].rates["1g"];

            metalName="22K Gold";

            break;

        case "gold24":

            rate=rateData.gold["24k"].rates["1g"];

            metalName="24K Gold";

            break;

        case "silver":

            rate=rateData.silver.rates["1g"];

            metalName="Silver";

            break;

    }

    const metalValue=rate*weight;

    const makingCharge=(metalValue*makingPercent)/100;

    const subTotal=metalValue+makingCharge;

    const gst=(subTotal*3)/100;

    const total=subTotal+gst;

    document.getElementById("resultMetal").textContent=metalName;

    document.getElementById("resultWeight").textContent=
    weight+" Gram";

    document.getElementById("resultRate").textContent=
    formatCurrency(rate);

    document.getElementById("resultMetalPrice").textContent=
    formatCurrency(metalValue);

    document.getElementById("resultMaking").textContent=
    formatCurrency(makingCharge);

    document.getElementById("resultGST").textContent=
    formatCurrency(gst);

    document.getElementById("resultTotal").textContent=
    formatCurrency(total);

}

/*==================================================
        BUTTON EVENT
==================================================*/

document
.getElementById("calculateBtn")
.addEventListener("click",calculatePrice);
/*==================================================
            MARKET DATA
==================================================*/

function renderMarketData(){

    document.getElementById("marketGold22").textContent =
        `▲ +₹${rateData.gold["22k"].change}`;

    document.getElementById("marketGold24").textContent =
        `▲ +₹${rateData.gold["24k"].change}`;

    document.getElementById("marketSilver").textContent =
        `▲ +₹${rateData.silver.change}`;

    document.getElementById("marketUpdated").textContent =
        `${rateData.updated.date} | ${rateData.updated.time}`;

}

/*==================================================
            RATE ALERT FORM
==================================================*/

function initAlertForm(){

    const form=document.getElementById("rateAlertForm");

    if(!form) return;

    form.addEventListener("submit",function(e){

        e.preventDefault();

        const name=document
        .getElementById("subscriberName")
        .value.trim();

        const mobile=document
        .getElementById("subscriberMobile")
        .value.trim();

        if(name===""){

            showToast("Please enter your full name.","error");

            return;

        }

        if(!/^[6-9]\d{9}$/.test(mobile)){
            
           showToast("Enter a valid mobile number.","error");

            return;

        }

        showToast(
    `Thank you ${name}! 🎉 Subscribed successfully.`,
    "success"
);

setTimeout(() => {

    form.reset();

}, 500);

        form.reset();

    });

}

/*==================================================
            NUMBER COUNTER
==================================================*/

function animateValue(id,endValue){

    const element=document.getElementById(id);

    if(!element) return;

    let start=0;

    const duration=800;

    const increment=endValue/40;

    const timer=setInterval(()=>{

        start+=increment;

        if(start>=endValue){

            start=endValue;

            clearInterval(timer);

        }

        element.textContent=formatCurrency(Math.floor(start));

    },duration/40);

}

/*==================================================
            OPTIONAL CARD ANIMATION
==================================================*/

function startCardAnimation(){

    animateValue(
        "gold22Price",
        rateData.gold["22k"].rates["1g"]
    );

    animateValue(
        "gold24Price",
        rateData.gold["24k"].rates["1g"]
    );

    animateValue(
        "silverPrice",
        rateData.silver.rates["1g"]
    );

    animateValue(
        "silverKgPrice",
        rateData.silver.rates["1kg"]
    );

}

/*==================================================
            PAGE LOADER
==================================================*/

window.addEventListener("load",()=>{

    renderMarketData();

    initAlertForm();

    startCardAnimation();

});

console.log(
    "✅ Shivaditya Jewellers Gold Rate Module Loaded Successfully"
);
/*==================================================
        DOWNLOAD RATE PDF
==================================================*/

document
.getElementById("downloadRateBtn")
.addEventListener("click", downloadRatePDF);

function downloadRatePDF() {

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF("p", "mm", "a4");

    //=========================
    // Header
    //=========================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("SHIVADITYA JEWELLERS", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Today's Gold & Silver Rate", 105, 28, { align: "center" });

    doc.text(
        `Updated : ${rateData.updated.date} | ${rateData.updated.time}`,
        105,
        35,
        { align: "center" }
    );

    doc.line(15, 42, 195, 42);

    //=========================
    // Gold Table
    //=========================

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("GOLD RATE", 15, 55);

    doc.setFontSize(12);

    let y = 65;

    doc.text("Weight", 20, y);
    doc.text("22K", 90, y);
    doc.text("24K", 150, y);

    y += 6;

    doc.line(15, y, 195, y);

    y += 8;

    goldTableData.forEach(item => {

        doc.text(item.weight, 20, y);

        doc.text(
            "Rs. " + Number(item.gold22).toLocaleString("en-IN"),
            90,
            y
        );

        doc.text(
            "Rs. " + Number(item.gold24).toLocaleString("en-IN"),
            150,
            y
        );

        y += 10;

    });

    //=========================
    // Silver Table
    //=========================

    y += 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);

    doc.text("SILVER RATE", 15, y);

    y += 10;

    doc.setFontSize(12);

    doc.text("Weight", 20, y);
    doc.text("Price", 120, y);

    y += 6;

    doc.line(15, y, 195, y);

    y += 8;

    silverTableData.forEach(item => {

        doc.text(item.weight, 20, y);

        doc.text(
            "Rs. " + Number(item.price).toLocaleString("en-IN"),
            120,
            y
        );

        y += 10;

    });

    //=========================
    // Footer
    //=========================

    doc.line(15, 260, 195, 260);

    doc.setFontSize(11);

    doc.text(
        "Shivaditya Jewellers",
        15,
        270
    );

    doc.text(
        "Website : www.shivadityajewellers.com",
        15,
        277
    );

    doc.text(
        "WhatsApp : +91 9795036150",
        15,
        284
    );

    doc.text(
        "Thank you for choosing us.",
        15,
        291
    );

    doc.save("Shivaditya-Jewellers-Gold-Rate.pdf");

}