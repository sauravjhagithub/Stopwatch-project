let minuteEl = document.getElementById('minute');
let secondsEl = document.getElementById('seconds');

let minuteCounter = 0;
let secondsCounter = 0;
let uniqueNo;


function startBtn(){
    uniqueNo = setInterval(function(){
    secondsCounter += 1;
    
    if(secondsCounter === 60){
        secondsCounter = 0;
        minuteCounter += 1;
    }
 

    if(secondsCounter < 10){
        secondsEl.textContent = "0" + secondsCounter;
    }else{
        secondsEl.textContent = secondsCounter;
    }

    
    if(minuteCounter < 60){
        minuteEl.textContent = "0" + minuteCounter;
    }else{
        minuteEl.textContent = minuteCounter;
    }

      }, 1000)
}

function stopBtn(){
    clearInterval(uniqueNo);
}


function resetBtn(){
    clearInterval(uniqueNo);
    minuteCounter = 0;
    secondsCounter = 0;
    minuteEl.textContent = "00";
    secondsEl.textContent = "00";
}
