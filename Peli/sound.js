function saveVolume(value){
    localStorage.setItem("volume",value);
}

function loadVolume() {
    const vol = localStorage.getItem("volume");
    if (vol === null){
        return 1;
    }
    return vol / 100.;
}

function setVolume(biisi){
    biisi.volume = loadVolume();
}


function playSound(src, loop = false){
    const audio = new Audio(src);
    audio.currentTime = 0;
    audio.loop=loop;
    audio.volume = loadVolume();
    audio.play();
    return audio;
}
function roh(){
    playSound("sounds/röh.mp3");
}

function isoRoh(){
    playSound("sounds/isoröh.mp3");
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

function indexBiisi(){
    playSound("sounds/index.mp3", true);
}


