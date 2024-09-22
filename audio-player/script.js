let currPage = 0;
let isPlay = false;
const play_btn = document.querySelector('.play-btn');
const audio = document.querySelector('audio');
audio.volume = 0.05;
const progress_bar = document.querySelector('.progress-bar');
play_btn.addEventListener('click', () => {
    if(isPlay === false){
        audio.play();
        play_btn.src = "./assets/svg/pause.png"
        isPlay = true;
    }
    else {
        audio.pause();
        play_btn.src = "./assets/svg/play.png"
        isPlay = false;
    }
});
function changeCurrTime (time) {
    time = Math.floor(time);
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time - minutes * 60);
    let minutesVal = minutes;
    let secondsVal = seconds;
    if(minutes < 10) {
        minutesVal = '0' + minutes;
    }
    if(seconds < 10) {
        secondsVal = '0' + seconds;
    }
    return minutesVal + ':' + secondsVal;
}
audio.addEventListener('timeupdate', () => {
    const progressPercent = audio.currentTime / audio.duration * progress_bar.max;
    progress_bar.value = progressPercent;
    document.querySelector('.curr-time').innerHTML = changeCurrTime(audio.currentTime);
});

progress_bar.addEventListener('click', (e) => {
    audio.play();
    play_btn.src = "./assets/svg/pause.png"
    isPlay = true;
    console.log(audio.duration * (e.offsetX / progress_bar.clientWidth));
    audio.currentTime = Math.floor(audio.duration * (e.offsetX / progress_bar.clientWidth));
})


const forward_btn = document.querySelector('.forward-btn');
const backward_btn = document.querySelector('.backward-btn');
function page1 () {
    audio.src = "./assets/audio/dontstartnow.mp3";
    audio.play();
    play_btn.src = "./assets/svg/pause.png";
    document.querySelector('.background').src = "./assets/img/dontstartnow.png";
    document.querySelector('.artist-name').innerHTML = "Dua Lipa";
    document.querySelector('.song-title').innerHTML = "Don't Start Now";
    document.querySelector('.img').src = "./assets/img/dontstartnow.png";
    document.querySelector('.max-time').innerHTML = "3:23";    
    console.log(audio.duration)
    progress_bar.max = 203.389388;
}
function page0 () {
    audio.src = "./assets/audio/beyonce.mp3";
        audio.play();
        play_btn.src = "./assets/svg/pause.png";
        document.querySelector('.background').src = "./assets/img/lemonade.png";
        document.querySelector('.artist-name').innerHTML = "Beyonce";
        document.querySelector('.song-title').innerHTML = "Don't Hurt Yourself";
        document.querySelector('.img').src = "./assets/img/lemonade.png";
        document.querySelector('.max-time').innerHTML = "3:53";
        progress_bar.max = 233.717551;
}
forward_btn.addEventListener('click', () => {
    if (currPage === 0) {
        page1();
        currPage++;
    }
    else {
        page0();
        currPage--;
    }
});
backward_btn.addEventListener('click', () => {
    if (currPage === 0) {
        page1();
        currPage++;
    }
    else {
        page0();
        currPage--;
    }
})