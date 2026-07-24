// ---------------- FLASHCARDS ----------------

const flashcards = [
{
question: "What is Artificial Intelligence?",
answer: "Artificial Intelligence is the simulation of human intelligence by machines."
},

{
question: "What is Cloud Computing?",
answer: "Cloud Computing provides computing services over the internet."
},

{
question: "What is HTML?",
answer: "HTML stands for HyperText Markup Language."
},

{
question: "What is CSS?",
answer: "CSS is used to style web pages."
},

{
question: "What is JavaScript?",
answer: "JavaScript adds interactivity to websites."
}
];

let currentCard = 0;

function nextCard() {

currentCard++;

if(currentCard >= flashcards.length){
currentCard = 0;
}

document.getElementById("question").innerHTML =
flashcards[currentCard].question;

document.getElementById("answer").innerHTML =
flashcards[currentCard].answer;

}



// ---------------- POMODORO TIMER ----------------

let minutes = 25;
let seconds = 0;

let timer;
let running = false;

function updateTimer(){

let min =
minutes < 10 ? "0"+minutes : minutes;

let sec =
seconds < 10 ? "0"+seconds : seconds;

document.getElementById("timer").innerHTML =
min + ":" + sec;

}

function startTimer(){

if(running) return;

running = true;

timer = setInterval(function(){

if(seconds == 0){

if(minutes == 0){

clearInterval(timer);

running = false;

alert("Pomodoro Session Completed!");

return;

}

minutes--;

seconds = 59;

}
else{

seconds--;

}

updateTimer();

},1000);

}

function pauseTimer(){

clearInterval(timer);

running = false;

}

function resetTimer(){

clearInterval(timer);

running = false;

minutes = 25;

seconds = 0;

updateTimer();

}

updateTimer();