// ---------- Envelope page: open the calendar ----------
const envelopeButton = document.getElementById('envelope-button');
if (envelopeButton) {
    envelopeButton.addEventListener('click', function () {
        window.location.href = 'calendar.html';
    });
}

// ---------- Calendar page ----------
// ✏️ Edit these 25 surprises. Day 25 is the pot at the bottom of the tree.
const GIFTS = [
    ["A little start", "Day one! Here's a hug, a hot chocolate, and a whole month of smiles ahead."],
    ["Cozy night", "Tonight: blankets, a movie of your choice, and snacks on me."],
    ["A song for you", "Put on our favorite song and dance in the kitchen."],
    ["Tiny treat", "Go grab your favorite sweet. This one's my treat."],
    ["Memory lane", "Remember our first winter together? I still smile about it."],
    ["Coupon", "Good for one breakfast in bed. Redeem anytime."],
    ["Cookie time", "We're baking cookies this weekend. You pick the kind."],
    ["Kind words", "You make every ordinary day feel a little bit magical."],
    ["Lights walk", "Bundle up. We're going to look at Christmas lights tonight."],
    ["Coupon", "Good for one back rub, no questions asked."],
    ["Wish list", "Tell me one small thing you've been wanting this year."],
    ["Letter", "Thank you for being exactly who you are."],
    ["Movie night", "Pick any holiday movie. I'll make the popcorn."],
    ["Surprise call", "Expect a call from someone who loves you today."],
    ["Warm sip", "Peppermint hot chocolate, made just how you like it."],
    ["Photo day", "Let's take a silly Christmas photo together."],
    ["Coupon", "Good for one 'you don't have to do the dishes' night."],
    ["Memory", "My favorite thing about you? Your laugh. Always your laugh."],
    ["Game night", "Cards, board games, or video games. You choose."],
    ["Cozy socks", "Check the dresser. Something warm is waiting for you."],
    ["Carol time", "Sing one carol out loud today. Badly is encouraged."],
    ["Date night", "Dinner out, just us. Dress up if you want."],
    ["Almost there", "Two more sleeps. Hope you're feeling the magic."],
    ["Christmas Eve", "Tonight, we get cozy and wait for Santa."],
    ["Merry Christmas!", "You are my favorite gift. I love you."]
];

// Where each number button sits on the image: [day, x%, y%, size (0 small, 1 big, 2 pot)]
const SPOTS = [[1, 50.0, 15.16, 0], [2, 40.67, 25.26, 0], [3, 59.33, 26.0, 0], [4, 31.33, 35.68, 0], [5, 50.0, 36.42, 0], [6, 68.67, 36.0, 0], [7, 22.0, 46.21, 0], [8, 40.67, 46.95, 0], [9, 59.33, 46.53, 0], [10, 78.0, 46.63, 0], [11, 13.6, 56.84, 0], [12, 31.8, 57.58, 0], [13, 50.0, 57.16, 0], [14, 68.2, 57.26, 0], [15, 86.4, 57.16, 0], [16, 10.83, 67.68, 0], [17, 26.33, 68.42, 0], [18, 41.83, 68.0, 0], [19, 57.33, 68.11, 0], [20, 72.83, 68.0, 0], [21, 88.33, 68.42, 0], [22, 21.33, 79.26, 1], [23, 50.0, 80.0, 1], [24, 78.67, 79.58, 1], [25, 50.0, 93.16, 2]];

function initCalendar() {
    const tree = document.getElementById("tree");
    const statusEl = document.getElementById("status");
    const dialog = document.getElementById("gift-dialog");

    let opened = [];
    try { opened = JSON.parse(localStorage.getItem("advent-opened") || "[]"); } catch (e) {}

    function refresh(b) {
    const d = +b.dataset.day;
    b.classList.toggle("opened", opened.includes(d));
    }

    SPOTS.forEach(([day, x, y, size]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hotspot" + (size ? " big" : "");
    b.dataset.day = day;
    b.style.left = x + "%";
    b.style.top = y + "%";
    b.textContent = day;
    b.setAttribute("aria-label", `Gift ${day}`);
    refresh(b);
    b.addEventListener("click", () => onGift(b));
    tree.appendChild(b);
  });

    function onGift(b) {
    const d = +b.dataset.day;
    const [title, msg] = GIFTS[d - 1];
    document.getElementById("gift-day").textContent = `Gift ${d}`;
    document.getElementById("gift-title").textContent = title;
    document.getElementById("gift-message").textContent = msg;
    dialog.showModal();
    if (!opened.includes(d)) {
        opened.push(d);
        try { localStorage.setItem("advent-opened", JSON.stringify(opened)); } catch (e) {}
        refresh(b);
        updateStatus();
        }
    }

    function updateStatus() {
        statusEl.textContent = opened.length ? `${opened.length} of 25 gifts opened` : "Tap any gift to open it.";
    }
    updateStatus();

    document.getElementById("gift-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

if (document.getElementById("tree")) initCalendar();