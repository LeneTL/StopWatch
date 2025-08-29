//MVC - Model, View, Controller

//Model -dataene våre
let [hours, minutes, seconds] = [0,0,0];
let showTotalTime = document.getElementById("showTotalTime")
let timer = 0
let TotalTime;
let Laptime;

//View

function stopwatch(){
    seconds++;
    if(seconds == 60){
        seconds = 0;
        minutes++;
        if(minutes== 60){
            minutes = 0;
            hours++;
        }
    }
    showTotalTime.innerHTML = hours + ":" + minutes +":" + seconds;
}

function startTimer(){
if(timer!== null){
    clearInterval(timer);
}
   timer = setInterval(stopwatch,1000);
}

