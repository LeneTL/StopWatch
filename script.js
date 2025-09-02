//MVC - Model, View, Controller
//https://www.youtube.com/watch?v=cO-qjCC_UYQ Start/Stop(pause)/reset hours,minutes,seconds

//Model -dataene våre
// let [hours, minutes, seconds] = [0,0,0];
let hours = 0;
let minutes = 0;
let seconds = 0;
// let [hours2, minutes2, seconds2] = [0,0,0];
let hours2 = 0;
let minutes2 = 0;
let seconds2 = 0;
let showTotalTime = document.getElementById("showTotalTime");
let showLapTime = document.getElementById("showLapTime");
let timer = 0;
let laptimer = 0;
let h2 = hours2 < 10 ? "0" + hours2: hours2; // if hours is less than 10 (hours < 10?) then it adds one "0" pluss the minutes there (so 0-9)
let m2 = minutes2 < 10 ? "0" + minutes2: minutes2;
let s2 = seconds2 < 10 ? "0" + seconds2: seconds2;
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

    let h = hours < 10 ? "0" + hours: hours; // if hours is less than 10 (hours < 10?) then it adds one "0" pluss the minutes there (so 0-9)
    let m = minutes < 10 ? "0" + minutes: minutes;
    let s = seconds < 10 ? "0" + seconds: seconds;


    showTotalTime.innerHTML = h + ":" + m +":" + s;
    // showLapTime.innerHTML = h + ":" + m +":" + s;

}

  function lapwatch(){
      seconds2++;
      if(seconds2 == 60){
         seconds2 = 0;
         minutes2++;
          if(minutes2== 60){
             minutes2 = 0;
             hours2++;
         }
      }
    h2 = hours2 < 10 ? "0" + hours2: hours2; // if hours is less than 10 (hours < 10?) then it adds one "0" pluss the minutes there (so 0-9)
    m2 = minutes2 < 10 ? "0" + minutes2: minutes2;
    s2 = seconds2 < 10 ? "0" + seconds2: seconds2;
    
    showLapTime.innerHTML = h2 + ":" + m2 +":" + s2;
  }


function startTimer(){
    clearInterval(timer);//this is so you cant double the start timer
    clearInterval(laptimer);
    
    timer = setInterval(stopwatch,1000);
    laptimer = setInterval(lapwatch,1000);
}

function pauseTimer(){
    clearInterval(timer);
    clearInterval(laptimer);
}


function saveLaptime(){
    document.getElementById("recordedTimes").innerHTML += `<li>${h2}:${m2}:${s2}</li>`;
    hours2 = 0;
    minutes2 = 0;
    seconds2 = 0;
    h2 = "00";
    m2 = "00";
    s2 = "00";
    showLapTime.innerHTML = "00:00:00"
}




function resetTimer(){
    clearInterval(timer);
    clearInterval(laptimer);
    hours = 0;
    minutes = 0;
    seconds = 0;
    hours2 = 0;
    minutes2 = 0;
    seconds2 = 0;
    h2 = "00";
    m2 = "00";
    s2 = "00";
    showTotalTime.innerHTML = "00:00:00"
    showLapTime.innerHTML = "00:00:00"
    document.getElementById("recordedTimes").innerHTML = ""
}