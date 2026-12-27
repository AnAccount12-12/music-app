const audio = document.getElementById("audioPlayer");

const playButtons = document.querySelectorAll(".play-button");
const mainPlay = document.querySelector(".main-play");

const songTitle = document.querySelector(".now-playing h4");
const playTitle = document.querySelector("#play-title");
const songArtist = document.querySelector(".now-playing p");

const playImg = document.querySelector("#play-img");
const playArtist = document.querySelector("#play-artist");
const footerPlay = document.querySelector("#footer-play");


const progressBar = document.querySelector(".progress-bar");
const progress = document.querySelector(".progress");

const currentTimeText =
    document.querySelector(".progress-area span:first-child");

const durationText =
    document.querySelector(".progress-area span:last-child");

let currentButton = null;


// ==========================
// PLAY BÀI HÁT
// ==========================

document.addEventListener("click", function(e){

        const button = e.target.closest(".play-button, .small-play")

        const song = button.dataset.song;
        const title = button.dataset.title;
        const artist = button.dataset.artist;
        const img = button.dataset.img

        playTitle.innerHTML = title
        playArtist.innerHTML = artist
        playImg.src = img

        footerPlay.style.display = 'flex'

        // Nếu đang phát bài này -> pause
        if (currentButton === this && !audio.paused) {

            audio.pause();

            this.textContent = "▶";
            mainPlay.textContent = "▶";

            return;
        }

        // Đổi sang bài mới
        audio.src = song;

        audio.play();

        // Reset tất cả nút
        playButtons.forEach(btn => {
            btn.textContent = "▶";
        });

        // Nút bài đang phát
        this.textContent = "❚❚";

        currentButton = this;

        // Cập nhật player
        songTitle.textContent = title;
        songArtist.textContent = artist;

        mainPlay.textContent = "❚❚";
});




// ==========================
// NÚT PLAY Ở PLAYER
// ==========================

mainPlay.addEventListener("click", function () {

    // Chưa chọn bài
    if (!audio.src) {
        alert("Hãy chọn một bài hát!");
        return;
    }

    // Đang pause -> play
    if (audio.paused) {

        audio.play();

        this.textContent = "❚❚";

        if (currentButton) {
            currentButton.textContent = "❚❚";
        }

    }

    // Đang play -> pause
    else {

        audio.pause();

        this.textContent = "▶";

        if (currentButton) {
            currentButton.textContent = "▶";
        }
    }

});


// ==========================
// THỜI GIAN BÀI HÁT
// ==========================

audio.addEventListener("loadedmetadata", function () {

    durationText.textContent = formatTime(audio.duration);

});


// ==========================
// THANH TIẾN TRÌNH
// ==========================

audio.addEventListener("timeupdate", function () {

    if (!audio.duration) return;

    const percent =
        (audio.currentTime / audio.duration) * 100;

    progressBar.style.width = percent + "%";

    currentTimeText.textContent =
        formatTime(audio.currentTime);

});


// ==========================
// CLICK THANH TIẾN TRÌNH
// ==========================

progress.addEventListener("click", function (e) {

    if (!audio.duration) return;

    const width = this.clientWidth;

    const clickX = e.offsetX;

    audio.currentTime =
        (clickX / width) * audio.duration;

});


// ==========================
// KHI BÀI HÁT KẾT THÚC
// ==========================

audio.addEventListener("ended", function () {

    mainPlay.textContent = "▶";

    if (currentButton) {
        currentButton.textContent = "▶";
    }

});


// ==========================
// ĐỔI GIÂY -> PHÚT
// ==========================

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const secs = Math.floor(seconds % 60);

    return minutes + ":" +
        (secs < 10 ? "0" : "") +
        secs;
}

async function loadMusic() {
    try {
        const res = await fetch("https://itunes.apple.com/search?term=vietnam+hits&limit=20&entity=song&country=vn");
        const data = await res.json();
        const songs = data.results;

        // Hiển thị danh sách
        document.getElementById('song-list').innerHTML = songs.map((s, i) => `
            <div class="song">
                <img src="${s.artworkUrl100}" alt="Music">

                <div class="song-number">
                    1
                </div>

                <div class="song-info">
                    <h3>${s.trackName}</h3>
                    <p>${s.artistName}</p>
                </div>

                <span class="duration">
                    --:--
                </span>

                <button 
    class="small-play"
    data-song="${s.previewUrl}"
    data-title="${s.trackName}"
    data-artist="${s.artistName}"
    data-img="${s.artworkUrl100}"
>
    ▶
</button>

                <button
    class="add-playlist"
    onclick="addToPlaylist(this)"
    data-song="${s.previewUrl}"
    data-title="${s.trackName}"
    data-artist="${s.artistName}"
    data-img="${s.artworkUrl100}"
>
    +
</button>
            </div>
        `).join('');
    } catch(e) {
        console.error("Lỗi tải BXH");
    }
}

window.onload = function(){
    loadMusic()
}

// ==========================
// PLAYLIST
// ==========================

let playlist = JSON.parse(
    localStorage.getItem("myPlaylist")
) || [];

let currentPlaylistIndex = -1;


// LƯU PLAYLIST
function savePlaylist() {

    localStorage.setItem(
        "myPlaylist",
        JSON.stringify(playlist)
    );

}


// HIỂN THỊ PLAYLIST
function renderPlaylist() {

    const playlistList = document.getElementById("playlist-list");

    if (playlist.length === 0) {

        playlistList.innerHTML =
            "<p>Chưa có bài hát nào trong playlist.</p>";

        return;
    }

    playlistList.innerHTML = playlist.map((song, index) => `

        <div class="playlist-song">

            <img src="${song.img}" alt="Music">

            <div class="song-info">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>

            <button onclick="playPlaylistSong(${index})">
                ▶
            </button>

            <button
                class="remove-playlist"
                onclick="removePlaylistSong(${index})">
                ✕
            </button>

        </div>

    `).join("");

}


// THÊM BÀI HÁT
function addToPlaylist(button) {

    const song = {
        song: button.dataset.song,
        title: button.dataset.title,
        artist: button.dataset.artist,
        img: button.dataset.img
    };

    // Kiểm tra bài hát đã tồn tại chưa
    const exists = playlist.some(
        item => item.song === song.song
    );

    if (exists) {

        alert("Bài hát đã có trong playlist!");

        return;
    }

    playlist.push(song);

    savePlaylist();

    renderPlaylist();

    alert("Đã thêm vào playlist!");
}


// XÓA BÀI HÁT
function removePlaylistSong(index) {

    playlist.splice(index, 1);

    if (index < currentPlaylistIndex) {
        currentPlaylistIndex--;
    } else if (index === currentPlaylistIndex) {
        currentPlaylistIndex = -1;
    }

    savePlaylist();

    renderPlaylist();

}


// PHÁT BÀI HÁT TRONG PLAYLIST
function playPlaylistSong(index) {

    if (!playlist[index]) return;

    currentPlaylistIndex = index;

    const song = playlist[index];

    audio.src = song.song;

    audio.play();

    // Cập nhật giao diện
    playTitle.textContent = song.title;
    playArtist.textContent = song.artist;

    playImg.src = song.img;

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    footerPlay.style.display = "flex";

    mainPlay.textContent = "❚❚";

    // Reset các nút phát
    document.querySelectorAll(
        ".play-button, .small-play"
    ).forEach(btn => {
        btn.textContent = "▶";
    });

    currentButton = null;

}


// TỰ ĐỘNG PHÁT BÀI TIẾP THEO
audio.addEventListener("ended", function() {

    mainPlay.textContent = "▶";

    if (currentButton) {
        currentButton.textContent = "▶";
    }

    if (currentPlaylistIndex !== -1) {

        const nextIndex = currentPlaylistIndex + 1;

        if (nextIndex < playlist.length) {

            playPlaylistSong(nextIndex);

        } else {

            currentPlaylistIndex = -1;

        }

    }

});


// HIỂN THỊ PLAYLIST KHI TẢI TRANG
renderPlaylist();