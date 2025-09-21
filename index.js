//variable decleration
let homeScore = 0
let guestScore = 0

//Home Score Incrementation 
function incrementHome1(){
    homeScore += 1
    document.getElementById("home-score-el").innerText = homeScore;
}
function incrementHome2(){
    homeScore += 2
    document.getElementById("home-score-el").innerText = homeScore;
}
function incrementHome3(){
    homeScore += 3
    document.getElementById("home-score-el").innerText = homeScore;
}

//Guest Score Incrementation 
function incrementGuest1(){
    guestScore += 1
    document.getElementById("guest-score-el").innerText = guestScore;
}
function incrementGuest2(){
    guestScore += 2
    document.getElementById("guest-score-el").innerText = guestScore;
}
function incrementGuest3(){
    guestScore += 3
    document.getElementById("guest-score-el").innerText = guestScore;
}

function reset(){
    homeScore = 0
    guestScore = 0
    document.getElementById("home-score-el").innerText = homeScore;
    document.getElementById("guest-score-el").innerText = guestScore;
}