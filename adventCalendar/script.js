// ===== envelope page =====

// WORKSHOP: INTERACTIONS | Customize button actions, navigation, popups, animations, and other behavior.
let envelope = document.getElementById("envelope-button");

if (envelope != null) {
    envelope.onclick = function () {
        envelope.classList.add("opening");
        document.body.classList.add("leaving");

        // wait for the fade then go to the calendar
        setTimeout(function () {
            window.location.href = "calendar.html";
        }, 650);
    };
}


// ===== gifts =====
// change the title / text / photo for each day here
// photo = the picture that shows up when you open the gift
// WORKSHOP: TEXT | Edit the messages, labels, prompts, and other words shown to visitors.
// WORKSHOP: IMAGES | Change image filenames and image paths used by this project.
let gifts = [
    { title: "A little start", text: "Day one! Here's a hug, a hot chocolate, and a whole month of smiles ahead.", photo: "assets/photos/placeholder.svg" },
    { title: "Cozy night", text: "Tonight: blankets, a movie of your choice, and snacks on me.", photo: "assets/photos/placeholder.svg" },
    { title: "A song for you", text: "Put on our favorite song and dance in the kitchen.", photo: "assets/photos/placeholder.svg" },
    { title: "Tiny treat", text: "Go grab your favorite sweet. This one's my treat.", photo: "assets/photos/placeholder.svg" },
    { title: "Memory lane", text: "Remember our first winter together? I still smile about it.", photo: "assets/photos/placeholder.svg" },
    { title: "Coupon", text: "Good for one breakfast in bed. Redeem anytime.", photo: "assets/photos/placeholder.svg" },
    { title: "Cookie time", text: "We're baking cookies this weekend. You pick the kind.", photo: "assets/photos/placeholder.svg" },
    { title: "Kind words", text: "You make every ordinary day feel a little bit magical.", photo: "assets/photos/placeholder.svg" },
    { title: "Lights walk", text: "Bundle up. We're going to look at Christmas lights tonight.", photo: "assets/photos/placeholder.svg" },
    { title: "Coupon", text: "Good for one back rub, no questions asked.", photo: "assets/photos/placeholder.svg" },
    { title: "Wish list", text: "Tell me one small thing you've been wanting this year.", photo: "assets/photos/placeholder.svg" },
    { title: "Letter", text: "Thank you for being exactly who you are.", photo: "assets/photos/placeholder.svg" },
    { title: "Movie night", text: "Pick any holiday movie. I'll make the popcorn.", photo: "assets/photos/placeholder.svg" },
    { title: "Surprise call", text: "Expect a call from someone who loves you today.", photo: "assets/photos/placeholder.svg" },
    { title: "Warm sip", text: "Peppermint hot chocolate, made just how you like it.", photo: "assets/photos/placeholder.svg" },
    { title: "Photo day", text: "Let's take a silly Christmas photo together.", photo: "assets/photos/placeholder.svg" },
    { title: "Coupon", text: "Good for one 'you don't have to do the dishes' night.", photo: "assets/photos/placeholder.svg" },
    { title: "Memory", text: "My favorite thing about you? Your laugh. Always your laugh.", photo: "assets/photos/placeholder.svg" },
    { title: "Game night", text: "Cards, board games, or video games. You choose.", photo: "assets/photos/placeholder.svg" },
    { title: "Cozy socks", text: "Check the dresser. Something warm is waiting for you.", photo: "assets/photos/placeholder.svg" },
    { title: "Carol time", text: "Sing one carol out loud today. Badly is encouraged.", photo: "assets/photos/placeholder.svg" },
    { title: "Date night", text: "Dinner out, just us. Dress up if you want.", photo: "assets/photos/placeholder.svg" },
    { title: "Almost there", text: "Two more sleeps. Hope you're feeling the magic.", photo: "assets/photos/placeholder.svg" },
    { title: "Christmas Eve", text: "Tonight, we get cozy and wait for Santa.", photo: "assets/photos/placeholder.svg" },
    { title: "Merry Christmas!", text: "You are my favorite gift. I love you.", photo: "assets/photos/placeholder.svg" }
];

// where the number buttons go on the tree picture
// [day, left %, top %, size]   size: 0 = small, 1 = big, 2 = the pot at the bottom
let spots = [
    [1, 50, 15.16, 0],
    [2, 40.67, 25.26, 0], [3, 59.33, 26, 0],
    [4, 31.33, 35.68, 0], [5, 50, 36.42, 0], [6, 68.67, 36, 0],
    [7, 22, 46.21, 0], [8, 40.67, 46.95, 0], [9, 59.33, 46.53, 0], [10, 78, 46.63, 0],
    [11, 13.6, 56.84, 0], [12, 31.8, 57.58, 0], [13, 50, 57.16, 0], [14, 68.2, 57.26, 0], [15, 86.4, 57.16, 0],
    [16, 10.83, 67.68, 0], [17, 26.33, 68.42, 0], [18, 41.83, 68, 0], [19, 57.33, 68.11, 0], [20, 72.83, 68, 0], [21, 88.33, 68.42, 0],
    [22, 21.33, 79.26, 1], [23, 50, 80, 1], [24, 78.67, 79.58, 1],
    [25, 50, 93.16, 2]
];


// ===== calendar page =====

let tree = document.getElementById("tree");

if (tree != null) {
    let statusText = document.getElementById("status");
    let progressBar = document.getElementById("progress-bar");
    let popup = document.getElementById("gift-dialog");
    let present = document.getElementById("present");

    // remember which gifts were already opened (saved in the browser)
    let opened = [];
    let saved = localStorage.getItem("advent-opened");
    if (saved != null) {
        opened = JSON.parse(saved);
    }

    // figure out what day it is so today's gift can glow
    let now = new Date();
    let today = 0;
    if (now.getMonth() == 11) { // 11 = december (months start at 0)
        today = now.getDate();
    }

    let allDone = false;

    function updateButton(button) {
        let day = Number(button.dataset.day);

        if (opened.includes(day)) {
            button.classList.add("opened");
            button.classList.remove("today");
        } else if (day == today) {
            button.classList.add("today");
        }
    }

    function updateStatus() {
        if (opened.length == 25) {
            statusText.textContent = "You opened them all!";
        } else if (opened.length > 0) {
            statusText.textContent = opened.length + " of 25 gifts opened";
        } else {
            statusText.textContent = "Tap any gift to open it.";
        }

        progressBar.style.width = (opened.length / 25) * 100 + "%";
    }

    function openGift(button) {
        let day = Number(button.dataset.day);
        let gift = gifts[day - 1];

        document.getElementById("gift-day").textContent = "Gift " + day;
        document.getElementById("gift-title").textContent = gift.title;
        document.getElementById("gift-message").textContent = gift.text;
        document.getElementById("gift-photo").src = gift.photo;
        document.getElementById("gift-caption").textContent = "December " + day;

        // play the present opening animation
        present.classList.remove("play");
        popup.showModal();
        present.offsetWidth; // this makes the animation restart every time (found this on stackoverflow)
        present.classList.add("play");

        if (!opened.includes(day)) {
            opened.push(day);
            localStorage.setItem("advent-opened", JSON.stringify(opened));
            updateButton(button);
            updateStatus();

            if (opened.length == 25) {
                allDone = true;
            }
        }
    }

    // make all the number buttons on the tree
    for (let i = 0; i < spots.length; i++) {
        let day = spots[i][0];
        let x = spots[i][1];
        let y = spots[i][2];
        let size = spots[i][3];

        let button = document.createElement("button");
        button.type = "button";
        button.className = "hotspot";
        if (size > 0) {
            button.className = "hotspot big";
        }
        button.dataset.day = day;
        button.style.left = x + "%";
        button.style.top = y + "%";
        button.textContent = day;
        button.setAttribute("aria-label", "Gift " + day);

        button.onclick = function () {
            openGift(button);
        };

        updateButton(button);
        tree.appendChild(button);
    }

    updateStatus();

    // closing the popup
    document.getElementById("gift-close").onclick = function () {
        popup.close();
    };

    popup.onclick = function (event) {
        // clicked the dark area outside the letter
        if (event.target == popup) {
            popup.close();
        }
    };

    // after the last gift go to the letter page
    popup.onclose = function () {
        if (allDone) {
            document.body.classList.add("leaving");
            setTimeout(function () {
                window.location.href = "ending.html";
            }, 650);
        }
    };
}


// ===== snow and hearts in the background =====

let reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let snow = document.getElementById("snow");
if (snow != null && !reduceMotion) {
    for (let i = 0; i < 28; i++) {
        let flake = document.createElement("i");
        flake.style.left = Math.random() * 100 + "%";
        flake.style.setProperty("--size", 4 + Math.random() * 6 + "px");
        flake.style.setProperty("--drift", Math.random() * 60 - 30 + "px");
        flake.style.animationDuration = 9 + Math.random() * 10 + "s";
        flake.style.animationDelay = -Math.random() * 18 + "s";
        snow.appendChild(flake);
    }
}

// hearts only show up on the letter page
let hearts = document.getElementById("hearts");
if (hearts != null && !reduceMotion) {
    let colors = ["#c4283a", "#e04a5b", "#f08a96", "#d9a85a"];

    for (let i = 0; i < 16; i++) {
        let heart = document.createElement("i");
        heart.textContent = "♥";
        heart.style.left = Math.random() * 100 + "%";
        heart.style.color = colors[i % 4];
        heart.style.setProperty("--size", 12 + Math.random() * 16 + "px");
        heart.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
        heart.style.setProperty("--spin", Math.random() * 60 - 30 + "deg");
        heart.style.animationDuration = 12 + Math.random() * 10 + "s";
        heart.style.animationDelay = -Math.random() * 20 + "s";
        hearts.appendChild(heart);
    }
}
// WORKSHOP: MEDIA | Update audio/video playback behavior here when the project uses media controls.
