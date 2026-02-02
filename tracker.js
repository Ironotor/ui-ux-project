function TrackMouse() {
    if(sessionStorage.getItem("clicks") == null) sessionStorage.setItem("clicks", 0);
    var clicks = parseInt(sessionStorage.getItem("clicks"));
    clicks += 1;
    sessionStorage.setItem("clicks", clicks);
    console.log(clicks);
};
function TrackError(){
    if(sessionStorage.getItem("errors") == null) sessionStorage.setItem("errors", 0);
    var errors = parseInt(sessionStorage.getItem("errors"));
    errors += 1;
    sessionStorage.setItem("errors", errors);
    console.log(errors);
}
function FinishTest(){
    let userResponse = confirm("Submit form?");
    if (userResponse) {
        window.location.replace("../test-tracker.html");
    } else {
        TrackError();
    }
}
document.addEventListener('click', TrackMouse);