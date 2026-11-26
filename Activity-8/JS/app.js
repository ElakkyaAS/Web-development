function showToast(){
    document.getElementById("toast").innerHTML="Please book your IPL tickets!";
    document.getElementById("toast").style.visibility = "visible";
    setTimeout(function(){
        document.getElementById("toast").style.visibility="hidden";
    },3000);
}
const matchSelect = document.getElementById("match");
const standSelect = document.getElementById("stand");
const quantityInput = document.getElementById("quantity");
const summaryMatch = document.querySelector("#summaryMatch");
const summaryStand = document.querySelector("#summaryStand");
const summaryPrice = document.querySelector("#summaryPrice");
const summaryQuantity = document.querySelector("#summaryQuantity");
const summaryTotal = document.querySelector("#summaryTotal");

const ticketPrices = {
    "CSK vs MI":{
        General: 500,
        Premium: 1500,
        VIP: 3000
    },
    "RCB vs KKR" : {
        General: 600,
        Premium: 1800,
        VIP: 3500
    }
};

function updateSummary(){
    const selectMatch = matchSelect.value;
    const selectStand = standSelect.value;
    const quantity = Number(quantityInput.value);
    const price = ticketPrices[selectMatch][selectStand];
    const total = price*quantity;
    summaryMatch.textContent = selectMatch;
    summaryStand.textContent = selectStand;
    summaryPrice.textContent = price;
    summaryQuantity.textContent = quantity;
    summaryTotal.textContent = total;
    showToast();
}
matchSelect.addEventListener("change", updateSummary);
standSelect.addEventListener("change", updateSummary);
quantityInput.addEventListener("change", updateSummary);

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

const gridView = document.getElementById("gridView");
const listView = document.getElementById("listView");
const matchGrid = document.querySelector(".match-grid");

gridView.addEventListener("click", function() {
    matchGrid.classList.remove("list-view");
});

listView.addEventListener("click", function() {
    matchGrid.classList.add("list-view");
});

const teamFilter = document.getElementById("teamFilter");

teamFilter.addEventListener("change", function() {
    const selectedTeam = teamFilter.value;
    const matchCards = document.querySelectorAll(".match-card");

    matchCards.forEach(function(card) {
        const matchName = card.querySelector("h2").textContent;

        if (selectedTeam === "all" || matchName.includes(selectedTeam)) {
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }
    });
});