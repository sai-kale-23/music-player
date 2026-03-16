let songs = [
"song1.mp3",
"song2.mp3",
"song3.mp3",
"song4.mp3"
];

let titles = [
"Yek dantay",
"Warkha Song",
"Gall Karke",
"ZERO "
];

let covers = [
"cover1.jpg",
"cover2.jpg",
"cover3.jpg",
"cover4.jpg"
];

let song = document.getElementById("song");
let title = document.getElementById("title");
let progress = document.getElementById("progress");
let ctrl = document.querySelector(".controls button:nth-child(2)");

let currentTimeEl = document.getElementById("currentTime");
let durationEl = document.getElementById("duration");

let cover = document.getElementById("cover");

let currentSong = 0;

function loadSong(){
song.src = songs[currentSong];
title.innerHTML = titles[currentSong];
cover.src = covers[currentSong];
}

loadSong();

function playPause(){

if(song.paused){
song.play();
ctrl.innerHTML = "⏸";
}
else{
song.pause();
ctrl.innerHTML = "▶";
}

}

song.onloadedmetadata = function(){

progress.max = song.duration;
durationEl.innerHTML = formatTime(song.duration);

}

song.addEventListener("timeupdate", function(){

progress.value = song.currentTime;
currentTimeEl.innerHTML = formatTime(song.currentTime);

});

progress.addEventListener("input", function(){

song.currentTime = progress.value;

});

function nextSong(){

currentSong++;

if(currentSong >= songs.length){
currentSong = 0;
}

loadSong();
song.play();
ctrl.innerHTML = "⏸";

}

function prevSong(){

currentSong--;

if(currentSong < 0){
currentSong = songs.length - 1;
}

loadSong();
song.play();
ctrl.innerHTML = "⏸";

}

function formatTime(time){

let minutes = Math.floor(time / 60);
let seconds = Math.floor(time % 60);

if(seconds < 10){
seconds = "0" + seconds;
}

return minutes + ":" + seconds;

}