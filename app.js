var alertBox = document.getElementById("alertBox");
var char1 = document.getElementById("char1");
var char2 = document.getElementById("char2");

function showAlert(text){
    alertBox.innerText = text;
    alertBox.style.display = "block";

    setTimeout(function(){
        alertBox.style.display = "none";
    },1500);
}

/* FIRST CHARACTER KEYS */
var firstCharKeys = ["B","E","N","W"];
var secondCharKeys = ["S","A","D"];

/* Show first alert */
setTimeout(function(){
    showAlert("First Player Move: Press B / E / N / W");
},500);

/* Show second alert */
setTimeout(function(){
    showAlert("Second Player Move: Press S / A / D");
},2500);


/* Keyboard Event */
document.addEventListener("keydown", function(event){

    /* FIRST CHARACTER MOVES */
    if(event.key.toUpperCase() === "B"){
        char1.src = "https://www.fightersgeneration.com/news2022/char/abobo-double-dragon-neogeo-victory.gif";
    }

    if(event.key.toUpperCase() === "E"){
        char1.src = "https://www.fightersgeneration.com/news2022/char/abobo-double-dragon-neogeo-punch.gif";
    }

    if(event.key.toUpperCase() === "N"){
        char1.src = "https://www.fightersgeneration.com/news2022/char/abobo-double-dragon-neogeo-kick.gif";
    }

    if(event.key.toUpperCase() === "W"){
        char1.src = "https://www.fightersgeneration.com/news2022/char/abobo-double-dragon-neogeo-chop.gif";
    }


    /* SECOND CHARACTER MOVES */

    if(event.key.toUpperCase() === "S"){
        char2.src = "https://www.fightersgeneration.com/characters/haoh-supersayiin.gif";
    }

    if(event.key.toUpperCase() === "A"){
        char2.src = "https://www.fightersgeneration.com/characters/hoahmaru-tornado.gif";
    }

    if(event.key.toUpperCase() === "D"){
        char2.src = "https://www.fightersgeneration.com/characters/hao-ng-twist.gif";
    }

});