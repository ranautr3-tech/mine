const questions = [
  "Before anything else… can I tell you something? 💭💖",
  "Do you know how incredibly special you are to me? 🥹",
  "Do you feel safe and happy when you’re with me? 🤍",
  "Do you smile when you think about us? 😊",
  "Can I be the reason behind that smile every day? 💕",
  "Would you hold my hand through every up and down? 🤝💫",
  "Can I choose you… again and again… every single day? 💘",
  "Will you be my Valentine? 🌹💖"
];


const photos = [
  "t2.jpeg",
  "tr4.jpeg",
  "t1.jpeg",
  "t5.jpeg",
  "tr5.jpeg",
  "tr2.jpeg",
  "tr3.jpeg",
];

let index = 0;

const questionText = document.getElementById("question");
const photo = document.getElementById("photo");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// YES BUTTON
yesBtn.addEventListener("click", () => {
  index++;

  if (index < questions.length) {
    questionText.innerHTML = questions[index];
    photo.src = photos[index];
  } else {
    document.body.innerHTML = `
      <div style="
        height:100vh;
        display:flex;
        justify-content:center;
        align-items:center;
        background:linear-gradient(to right,#ff758c,#ff7eb3);
        color:white;
        text-align:center;
        font-family:Comic Sans MS;
        padding:20px;
      ">
        <div>
          <h1>YAYYYY 💕🥹</h1>
          <h2>You just made me the happiest person alive 💖</h2>
          <p>Happy Valentine’s Day, my love 🌹</p>
        </div>
      </div>
    `;
  }
});

// NO BUTTON RUNS AWAY
noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("touchstart", moveButton);

function moveButton() {
  const card = document.querySelector(".card");
  const rect = card.getBoundingClientRect();

  const x = Math.random() * (rect.width - 100);
  const y = Math.random() * (rect.height - 50);

  noBtn.style.left = rect.left + x + "px";
  noBtn.style.top = rect.top + y + "px";
}


// FLOATING HEARTS
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);


