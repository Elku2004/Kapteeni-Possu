function saveMusicVolume(value){
    localStorage.setItem("musicVolume",value);
}

function loadMusicVolume() {
    const vol = localStorage.getItem("musicVolume");
    if (vol === null){
        return 1;
    }
    return vol / 100.;
}

function setMusicVolume(biisi){
    biisi.volume = loadMusicVolume();
}

function saveSfxVolume(value) {
    localStorage.setItem("sfxVolume", value);
}

function loadSfxVolume() {
    const vol = localStorage.getItem("sfxVolume");
    if (vol === null) {
        return 1;
    }
    return vol / 100;
}


function playSound(src, loop = false, rate = 1, volume = loadMusicVolume()){
    const audio = new Audio(src);
    audio.currentTime = 0;
    audio.loop=loop;
    audio.volume = volume;
    audio.preservesPitch = false;
    audio.playbackRate = rate;
    audio.play();
    return audio;
}
function roh(){
    playSound("sounds/röh.mp3", false, 1, loadSfxVolume());
}

// muuttaa intervallin playback-nopeudeksi
// kiitos pure data -foorumi
function semitonesToRate(semitones) {
    return Math.pow(2, semitones/12);
}

// oktaavi mollinuotteja
const notes = ["0","2","3","5","7","8","10","12"];
let currentStep = 0; 

function isoRoh(){

    const suunta = Math.random() < 0.5 ? -1 : 1; // joko -1 tai 1 
    const intervalli = Math.random() < 0.5 ? 1 : 2; // joko 1 tai 2

    currentStep += suunta * intervalli;
    // rajataan alue välille 0...14
    if (currentStep < 0){
        currentStep = 1;
    }
    if (currentStep >= notes.length){
        currentStep = notes.length - 2;
    }

    const nuotti = notes[currentStep];

    if (localStorage.getItem("määrä") >= 999)
        playSound("sounds/kulta.mp3", false, 1, loadSfxVolume());
    else {
        playSound("sounds/isoröh.mp3", false, semitonesToRate(nuotti), loadSfxVolume());
    }
}

function outoBiisi(){
    playSound("sounds/possu.mp3", true);
}

function asetusBiisi(){
    return playSound("sounds/settings.mp3", true);
}

function tarinaBiisi(){
    playSound("sounds/about.mp3", true);
}

function vauhtiBiisi(){
    playSound("sounds/leaderb.mp3", true);
}

