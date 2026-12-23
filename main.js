let profileopened = false;
let shopopened = false;
let inventoryopened = false;
let coins = 50;

const snowcontainer = document.getElementById("snowcontainer");

for (let i = 0; i < 20; i++) {
    const snow = document.createElement("span");

    snow.classList.add("snowflake");
    snow.textContent = "*";

    snow.style.left = Math.random() * 100 + "%";
    snow.style.animationDuration = (5 + Math.random() + 8) + "s";
    snow.style.animationDelay = Math.random() * 8 + "s";
    //snow.style.fontSize = (5 + Math.random() * 10) + "px";
    snow.style.fontSize = "40px";
    
    snowcontainer.appendChild(snow);
}

function openprofile() {
    if (profileopened) {
        document.getElementById("profilestats").style.display = "none";
        document.getElementById("profilestats").classList.add("profileopen");
        profileopened = false;
    } else {
        document.getElementById("profilestats").style.display = "block";
        document.getElementById("profilestats").classList.remove("profileopened");
        profileopened = true;
    }
}

function openshop() {
    document.getElementById("shop").style.display = "block";
}

function closeshop() {
    document.getElementById("shop").style.display = "none";
}

function openinventory() {
    if (inventoryopened) {
        document.getElementById("inventory").style.display = "none";
        inventoryopened = false;
    }

    else {
        document.getElementById("inventory").style.display = "block";
        inventoryopened = true;
    }
}

function visittown() {
    document.getElementById("towncontainer").style.display = "flex";
    
}