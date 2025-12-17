                // coronometr
const showtime = document.querySelector(".timer");
const input = document.querySelector(".input1");
const Btn = document.querySelector("#btn");
const h1 = document.querySelector(".h1");
const h2 = document.querySelector(".h2");
const h22 = document.querySelector(".h22");
const btn2 = document.querySelector(".btn2");


let timer = [0,0,0];
let interval;
let result;
let answer = Number(input.value);
let num1 = randomInt(1,10);
let num2 = randomInt(1,10);


// random mathematical oprations
function randomOprator() {

    let oprators = ['/','-','+','*'];
    const randomOprators = oprators[Math.floor(Math.random() * oprators.length)];
    
    switch (randomOprators) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '/':
            result = Math.floor(num1 / num2);
            break;
        case '*':
            result = num1 * num2;
            break;
    }
    h1.innerHTML = `${num1} ${randomOprators} ${num2} = ?`;
    // setTimeout( () => {

    //     h1.innerHTML = `${num1} ${randomOprators} ${num2} = ${result}`
    // } , 18000);

}


// create a random number in select range
function randomInt(min , max) {
    
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function setZero(time) {
    if ( time <= 9 ) {

        time = "0"+time;
    }
    return time;
}
function start() {

    currenttime = setZero(timer[0])+":"+setZero(timer[1])+":"+setZero(timer[2]);
    showtime.innerHTML = currenttime;

    timer[2]++;

    if ( timer[2] == 100 ) {

        timer[2] = 0;
        timer[1]++;
    } else if ( timer[1] == 60 ) {
        
        timer[1] = 0;
        timer[0]++;
        showtime.style.color = "green";
    }else if ( timer[1] === 10 ) {
        
        reset();
        
    }
}

function checkAnswer() {

    if ( input.value == result ) {

        clearInterval(interval);
        h2.innerHTML = "Your answer is correct...";
        h22.innerHTML = "Reloading page to try again";
        h2.style.color = "rgb(0, 218, 15)";
    }else if ( input.value !== result ) {

        clearInterval(interval);
        h22.innerHTML = "Reloading page to try again";
        h2.innerHTML = "Your answer is not correct...";
        h1.innerHTML = `Answer is ${result}`;
        h2.style.color = "red";
    }
     input.value = "";
}
function reset() {

    clearInterval(interval);
    timer = [0,0,0];
    interval = null;
    h2.innerHTML = "Time is up...";
    setTimeout(() => {
        h22.innerHTML = "Reloading page to try again";
    } , 2000);
    input.setAttribute("disabled" , "");

}

Btn.addEventListener('click' , () => {

     checkAnswer();
     reset();
});

btn2.addEventListener('click' , () => {

    interval = setInterval(start , 10);
    randomOprator();
    btn2.setAttribute("disabled" , "");
    
})

input.addEventListener('input' , () => {

    if ( input.value == result ) {

        Btn.style.backgroundColor = "rgba(72, 239, 0, 1)";
    }else if ( input.value !== result ) {
        
        Btn.style.backgroundColor = "red";
    }
})
