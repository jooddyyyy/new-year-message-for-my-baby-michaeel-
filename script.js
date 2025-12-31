const screen = document.getElementById("screen");
const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

/* 🎵 PLAY / PAUSE */
function toggleMusic() {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicBtn.innerText = "⏸";
    }).catch(err => {
      console.log("Audio blocked:", err);
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    musicBtn.innerText = "🎵";
  }
}

/* SCREENS */
function screenAnniversary() {
  screen.innerHTML = `
    <img src="images/cute.png" class="hero-img">
    <h1>Happy New Year</h1>
    <p class="subtitle">to the love of my life ♡</p>
    <div class="btns">
      <button class="pink" onclick="screenEnvelope()">Open ♡</button>
    </div>
  `;
}

function screenEnvelope() {
  screen.innerHTML = `
    <img src="images/envelope.png" class="hero-img">
    <h1>Ooo.. a message ♡</h1>
    <p>Do you want to open it?</p>
    <div class="btns">
      <button class="pink" onclick="screenMessage()">Open it</button>
      <button class="green" onclick="screenTryAgain()">No ty</button>
    </div>
  `;
}

function screenMessage() {
  screen.innerHTML = `
    <h1>Hi babyyy… ♡</h1>
    <p>
      Happy New Year, my love. 🤍
      <br><br>
      Ever since I met a cutie patootie like you, my heart has quietly admired you from afar.
      Sometimes I still ask myself how I got lucky enough to be loved by someone as kind,
      patient, and genuine as you.
      <br><br>
      I know we’ve had our ups and downs, and I know I can be difficult sometimes.
      There were moments when I asked for a breakup over a single mistake we both made—
      but you never walked away. You stayed. You chose me, even when I felt tired,
      scared, and ready to give up. That’s something I will forever be grateful for.
      <br><br>
      Thank you for loving me the way you do—for the care, the effort, the sacrifices,
      and even the times you helped me when I needed something and had no one else
      to lean on. Thank you for always making me feel that no matter what happens,
      I am not alone.
      <br><br>
      I will always treasure you, not just as my husband, but as my partner,
      my safe place, and my home.
      <br><br>
      I’m sorry if I’m stubborn. I’m sorry if I can’t always give you the physical love you want.
      I’m sorry for the times I struggle to trust, even though I’m trying with all my heart.
      Please know that despite my flaws, my love for you is real and deep.
      <br><br>
      This year, I hope we choose peace more often—less arguments, more understanding,
      more love, and more moments where we simply hold onto each other.
      No matter what comes our way, my heart is happiest when it’s with you.
      <br><br>
      I can’t wait to finally meet you in February—my heart has been counting the days,
      and so has your mom.
      <br><br>
      I pray that this coming year brings you happiness, success,
      and everything you deserve.
      <br><br>
      I love you more than words can explain, baby.
      <br><br>
      <strong>Happy New Year… always and forever, I LOVEEEE YOUUUU. ❤️</strong>
    </p>
    <div class="btns">
      <button class="pink" onclick="screenAnniversary()">Restart ♡</button>
    </div>
  `;
}

function screenTryAgain() {
  screen.innerHTML = `
    <img src="images/crying.png" class="hero-img">
    <h1>Awh… try again please >_<</h1>
    <div class="btns">
      <button class="pink" onclick="screenEnvelope()">Again?</button>
    </div>
  `;
}

/* START */
screenAnniversary();
