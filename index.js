let scoreHomeEl = document.getElementById("scoreHome")
let scoreGuestEl = document.getElementById("scoreGuest")
let home = 0
let guest = 0

function add1Home(){
    scoreHomeEl.innerText = home += 1
}
function add2Home(){
    scoreHomeEl.innerText = home += 2
}
function add3Home(){
    scoreHomeEl.innerText = home += 3
}

function add1Guest(){
    scoreGuestEl.innerText = guest += 1
}
function add2Guest(){
    scoreGuestEl.innerText = guest += 2
}
function add3Guest(){
    scoreGuestEl.innerText = guest += 3
}
function reset(){
    home =0
    guest =0
    scoreHomeEl.innerText = home
    scoreGuestEl.innerText = guest 
}