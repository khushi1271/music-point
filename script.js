console.log("welcome to music point");

// 🎧 audio
let audioElement = new Audio();
let songIndex = 0;

// 🎮 controls
let masterPlay = document.getElementById("masterPlay");
let myprogressbar = document.getElementById("myprogressbar");
let songItems = Array.from(document.getElementsByClassName("songItem"));
let nextBtn = document.querySelector(".fa-forward-fast");
let prevBtn = document.querySelector(".fa-backward");
let bottomSongName = document.getElementById("songName");

// 🎵 songs list
let songs = [
    { songName: "Song 1", filePath: "song1.mp3" },
    { songName: "Song 2", filePath: "song2.mp3" },
    { songName: "Song 3", filePath: "song3.mp3" },
    { songName: "Song 4", filePath: "song4.mp3" },
    { songName: "Song 5", filePath: "song5.mp3" },
    { songName: "Song 6", filePath: "song6.mp3" },
    { songName: "Song 7", filePath: "song7.mp3" },
    { songName: "Song 8", filePath: "song8.mp3" },
    { songName: "Song 9", filePath: "song9.mp3" },
    { songName: "Song 10", filePath: "song10.mp3" },
   { songName: "Song 11", filePath: "song11.mp3" },
    
];

// 🔹 default load
audioElement.src = songs[0].filePath;
bottomSongName.innerText = songs[0].songName;

// 🔁 reset all play icons
function resetAllPlays() {
    songItems.forEach(item => {
        item.getElementsByTagName("i")[0]
            .classList.replace("fa-pause", "fa-play");
    });
}

// ▶ bottom play button
masterPlay.addEventListener("click", () => {
    if (audioElement.paused) {
        audioElement.play();
        masterPlay.classList.replace("fa-play", "fa-pause");
    } else {
        audioElement.pause();
        masterPlay.classList.replace("fa-pause", "fa-play");
    }
});

// ▶ song list click
songItems.forEach((element, index) => {
    let playIcon = element.getElementsByTagName("i")[0];

    playIcon.addEventListener("click", () => {
        resetAllPlays();

        songIndex = index;
        audioElement.src = songs[index].filePath;
        audioElement.play();

        playIcon.classList.replace("fa-play", "fa-pause");
        masterPlay.classList.replace("fa-play", "fa-pause");

        bottomSongName.innerText = songs[index].songName;
    });
});

// ⏳ progress bar update
audioElement.addEventListener("timeupdate", () => {
    if (!isNaN(audioElement.duration)) {
        myprogressbar.value =
            (audioElement.currentTime / audioElement.duration) * 100;
    }
});

// ⏩ seek
myprogressbar.addEventListener("input", () => {
    if (!isNaN(audioElement.duration)) {
        audioElement.currentTime =
            (myprogressbar.value * audioElement.duration) / 100;
    }
});

// ⏭ next
nextBtn.addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong();
});

// ⏮ previous
prevBtn.addEventListener("click", () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    playSong();
});

// ▶ helper play function
function playSong() {
    audioElement.src = songs[songIndex].filePath;
    audioElement.play();

    resetAllPlays();
    songItems[songIndex]
        .getElementsByTagName("i")[0]
        .classList.replace("fa-play", "fa-pause");

    masterPlay.classList.replace("fa-play", "fa-pause");
    bottomSongName.innerText = songs[songIndex].songName;
}
