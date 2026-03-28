// منع الرجوع
if(sessionStorage.getItem("banned")){
  document.body.innerHTML = "<h1 style='color:red'>You shouldn't be here...</h1>";
  throw new Error("Blocked");
}

// عناصر
let text = document.getElementById("text");
let scare = document.getElementById("scare");
let scream = document.getElementById("sound");
let heartbeat = document.getElementById("heartbeat");

// تأخير
function wait(ms){
  return new Promise(r => setTimeout(r, ms));
}

// صوت
function speak(t){
  let s = new SpeechSynthesisUtterance(t);
  s.pitch = 0.3;
  s.rate = 0.8;
  speechSynthesis.speak(s);
}

// إيقاف نبض القلب
function stopHeartbeat(){
  heartbeat.pause();
  heartbeat.currentTime = 0;
}

// النصوص
let words = [
"HUH!!","You!","What are you doing here...",
"I warned you didn't i ?","You idiot...stop trust strangers","hmmm","We are-","shh DO NOT disturb me","i can hear ur heart beating","it's okey",
"we will be fine","just breath","I said BREATH!","And now!","see","U good!","Now",
"be calm","like i said","here...we are not alone","i know u r confused","but u need to trust me..i mean half trust",
"i am about to save you","and-","you know what...forget abt it","ur ","just..do not you dare to step outside","u are stuck here with me",
"yes..you and me","alone..","hhh",
"...",
"anyway","do you feel me?","watching you?",
"hey","fast,your eyes!!"
];

let beforeChoice = [
"i told u to cover ur eyes dummmy!","i am so sorry..","NO i am not","it's ur fault not mine","but..","gosh,u made me scare too","hhhhh,gotcha that's my win",
"umm then","you can go now","wait",
"Don't want to tell me ur name before u leave?"
];

let yesPath = [
"Good... I like honest people",
"So your name is...",
"\"Name\" ... nice name",
"mine is ...Nar",
"better for u to remmeber or i will come after u..."
];

let noPath = [
"Hmm... hiding it?",
"You are boring...",
"but it's okey.."
];

let ending = [
"I mean","Really loved playing with u",
"But my time is over","Have a nice day","Bye",
".",".",".",".",".",
"U still here?","...",".",".",
"Wtf it's not a game","براااا","..","انت تثيراستفزازي !! عند ثلاثة..ستخرج",".",
"1",".","2",".","2.4",".","2.9",".","2.91","....",
"\"Name\" !!!","Just go wtf"
];

let playerName = "";

// عرض النصوص
async function showTexts(list, speed=3000){
  let laugh = document.getElementById("laughSound");

  for(let line of list){

    text.textContent = line;

    // 😈 إذا النص فيه ضحك
    if(line.toLowerCase().includes("hhh")){
      if(laugh){
        laugh.currentTime = 0;
        laugh.play().catch(()=>{});
      }
    }

    await wait(speed);
  }
}

// 💥 جامب سكار


async function playJump(){

  // 🔊 إيقاف الصوت المخيف فورًا
  let scaryBg = document.getElementById("scaryBg");
  if(scaryBg){
    scaryBg.pause();
    scaryBg.currentTime = 0;
  }

  document.body.classList.add("flash");

  // ❌ إخفاء النص
  text.style.display = "none";

  // 👇 ظهور الصورة
  scare.style.display = "block";
  scare.classList.add("show");

  // 😱 صوت الجامب سكار
  scream.currentTime = 0;
  scream.play();

  await wait(3200);

  scare.style.display = "none";

  // رجوع النص
  text.style.display = "block";

  // 🔊 تشغيل أصوات بعد الجامب سكار (تسلسل)
  let postScareSounds = [
    document.getElementById("post1"),
    document.getElementById("post2"),
    document.getElementById("post3")
  ];

  let i = 0;

  function playNextSound(){
    if(i >= postScareSounds.length) return;

    let sound = postScareSounds[i];
    sound.currentTime = 0;
    sound.play().catch(()=>{});
    i++;

    sound.addEventListener("ended", playNextSound, { once: true });
  }

  playNextSound();
}


// 🎬 البداية
async function startGame(){

  // تهيئة scream فقط
  await scream.play().catch(()=>{});
  scream.pause();
  scream.currentTime = 0;

  await showTexts(words, 3000);

  // ⏳ النبض شغال من البداية (من click)
  await wait(2000);

  // ❌ إيقاف قبل الصدمة
  stopHeartbeat();

  // ⏳ صمت مرعب
  await wait(1000);

  // 💥 الصدمة
  await playJump();

  await showTexts(beforeChoice, 3000);

  document.getElementById("choiceBox").style.display="block";
}

// Yes
window.answerYes = async function(){
  document.getElementById("choiceBox").style.display="none";

  playerName = prompt("Your name...");
  if(!playerName) playerName="Unknown";

  await runPath(yesPath);
}

// No
window.answerNo = async function(){
  document.getElementById("choiceBox").style.display="none";

  playerName="Stranger";

  await runPath(noPath);
}

// المسار
async function runPath(path){

  let laugh = document.getElementById("laughSound");

  for(let line of path){

    // 😈 تشغيل الضحك إذا موجود
    if(line.toLowerCase().includes("hhh")){
      if(laugh){
        laugh.currentTime = 0;
        laugh.play().catch(()=>{});
      }
    }

    if(line.includes("Name")){
      text.textContent = `"${playerName}"`;
      speak(playerName);
    } else {
      text.textContent = line;
    }

    await wait(3000);
  }

  await runEnding();
}
// النهاية
async function runEnding(){


  let danger = ["1","2","2.4","2.9","2.91"];

  for(let line of ending){

    if(line.includes("Name")){
      text.innerText = `"${playerName}" !!!`;
      speak(playerName + "!!!");
    } else {
      text.innerText = line;
    }

    if(danger.includes(line)){
      document.body.classList.add("hardShake");
      setTimeout(()=>document.body.classList.remove("hardShake"),300);
    }

    await wait(3000);
  }

  sessionStorage.setItem("banned","true");

  text.style.display="none";
  document.getElementById("kickMessage").style.display="block";

  speak("Get out");

  await wait(3000);
  window.location.href="about:blank";
}


// ✅ التشغيل (أهم جزء)
document.body.addEventListener("click", async () => {
  heartbeat.currentTime = 0;
  heartbeat.loop = false; // نبض مرة واحدة فقط
  heartbeat.volume = 0.3;
  await heartbeat.play().catch(()=>{});

  heartbeat.addEventListener("ended", () => {
    let scaryBg = document.getElementById("scaryBg");
    scaryBg.currentTime = 0;
    scaryBg.loop = true;
    scaryBg.volume = 0.5;
    scaryBg.play().catch(()=>{});
  }, { once: true });

  startGame();
}, { once: true })
