const PASSCODE = "2027";
const starsData = [
  { x: 50, y: 24, image: "1.jpeg", text: "حبيت ابتدي السنه بحاجه مميزه كعادتي يعني وانت اكتر حاجه مميزه عندي فحياتي" },
  { x: 67, y: 14, image: "2.jpeg", text: "حبيبي كلامك وضحكتك اول ما تشوفني دي اكتر حاجه مخلياني بموت فيك كده مش بحبك بس انت اكتر حاجه بتقلبلي يومي وتخليه كويس حتي لو كنت بمر ب وقت وحش" },
  { x: 85, y: 24, image: "3.jpeg", text: "يارب السنه الجديده نكون سوا وجمب بعض فيها وعلطول ساندين بعض" },
  { x: 86, y: 46, image: "4.jpeg", text: "بحب انك فاكر تفاصيلي الصغيره" },
  { x: 72, y: 68, image: "5.jpeg", text: "حتي خناقتنا وال بتعمله كل حاجه بينا بحبها وممتنه ليها" },
  { x: 50, y: 88, image: "6.jpeg", text: "معاك بحس اني ف بيتي وان ده مكاني وان احلامي وكل حاجه بعملها عشان تستاهلها وتستاهل اكتر منها كمان" },
  { x: 28, y: 68, image: "7.jpeg", text: "لسه بفرح لما اشوف اسمك علي تليفوني ب رنه أو ب مسدج بفرح زي البيبي الصغنن" },
  { x: 14, y: 46, image: "8.jpeg", text: "عايزه اعمل معاك ذكرايات اكتر واكتر ونفضل علطول سوا" },
  { x: 15, y: 24, image: "9.jpeg", text: "لو رجع بيا الزمن اكتر حاجه متاكده منها انهي هختارك تاني بحبك يا اغلي حاجه ف حياتي وعندي" },
  { x: 33, y: 14, image: "10.jpeg", text: "كل سنه واحنا سوا يا اغلي حاجه عندي ❤️" }
];

const lockScreen = document.getElementById("lockScreen");
const skyScreen  = document.getElementById("skyScreen");
const passInput  = document.getElementById("passInput");
const unlockBtn  = document.getElementById("unlockBtn");
const errorMsg   = document.getElementById("errorMsg");
const heartStage = document.getElementById("heartStage");
const counter    = document.getElementById("counter");
const memoryCard = document.getElementById("memoryCard");
const memoryImg  = document.getElementById("memoryImg");
const quote      = document.getElementById("quote");
const hint       = document.getElementById("hint");
const finale     = document.getElementById("finale");
const reply      = document.getElementById("reply");

let current = 0;

function unlock() {
  if (passInput.value.trim() === PASSCODE) {
    lockScreen.classList.remove("active");
    skyScreen.classList.add("active");
  } else {
    errorMsg.textContent = "الباسورد غلط، جرب تاني";
  }
}

unlockBtn.addEventListener("click", unlock);
passInput.addEventListener("keydown", (e) => e.key === "Enter" && unlock());

const starEls = starsData.map((s) => {
  const el = document.createElement("span");
  el.className = "star";
  el.textContent = "★";
  el.style.left = s.x + "%";
  el.style.top = s.y + "%";
  heartStage.appendChild(el);
  return el;
});

heartStage.addEventListener("click", () => {
  if (current >= starsData.length) return;
  const s = starsData[current];
  starEls[current].classList.add("lit");
  quote.textContent = s.text;
  memoryImg.onerror = () => {
    memoryImg.onerror = null;
    memoryImg.src = `images/${s.image}`;
  };
  memoryImg.src = s.image;
  memoryCard.classList.add("show");
  current++;
  counter.textContent = `${current} من ${starsData.length}`;
  if (current === starsData.length) {
    hint.textContent = "كل سنة وإحنا سوا ❤️";
    finale.classList.add("show");
  }
});

document.querySelectorAll(".choices .btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    reply.innerHTML = `${btn.dataset.choice} ❤️ كل سنة وإحنا سوا<br><a class="btn back-link" href="memories.html">افتح وردة اللغات</a>`;
  });
});