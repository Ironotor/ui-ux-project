window.addEventListener("load", load)
function load(){
    var start = sessionStorage.getItem("start");
    var end = Date.now();
    var total = (end - start)/1000;
    let minutes = Math.floor(total / 60);
    let seconds = total % 60;
    document.querySelector("#time").innerHTML = "Total Time: " + minutes + " : " + seconds;
    document.querySelector("#clicks").innerHTML = "Total Clicks:" + sessionStorage.getItem("clicks");
    document.querySelector("#errors").innerHTML = "Total Errors:" + sessionStorage.getItem("errors");
}
function resetTest(){
    sessionStorage.clear();
    document.querySelector("#time").innerHTML = "Total Time:"
    document.querySelector("#clicks").innerHTML = "Total Clicks:"
    document.querySelector("#errors").innerHTML = "Total Errors:"
    console.log("cleared");
}
function startTest(){
    sessionStorage.clear();
    sessionStorage.setItem("start", Date.now());
    window.location.replace("index.html");
}
function startSurvey(){
    window.location.replace("https://docs.google.com/forms/d/e/1FAIpQLSezPdDxPj1-7kGancLiaypnDxLh8T9k2zI0GqLt0E2HMLXwdQ/viewform?usp=dialog");
}