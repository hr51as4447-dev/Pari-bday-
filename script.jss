// Happy Birthday Website - Part 1

const musicBtn = document.getElementById("musicBtn");
const song = document.getElementById("song");

// Play / Pause Music
musicBtn.addEventListener("click", () => {
    if (song.paused) {
        song.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } else {
        song.pause();
        musicBtn.innerHTML = "🎵 Play Music";
    }
});

// Welcome Confetti
window.onload = () => {

    confetti({
        particleCount:250,
        spread:180,
        origin:{y:0.6}
    });

};

// Automatic Confetti every 6 seconds
setInterval(() => {

    confetti({
        particleCount:120,
        spread:120,
        origin:{
            x:Math.random(),
            y:Math.random()-0.2
        }
    });

},6000);

// Floating Hearts
function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="100vh";
heart.style.fontSize=(20+Math.random()*25)+"px";
heart.style.animation="floatHeart 7s linear";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},7000);

}

setInterval(createHeart,900);

// Sparkle Effect
function sparkle(){

const star=document.createElement("div");

star.innerHTML="✨";

star.style.position="fixed";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.fontSize="18px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},1200);

}

setInterval(sparkle,500);
// ==============================
// Part 3.2
// ==============================

// Surprise Message
const surpriseBtn = document.getElementById("surpriseBtn");

if(surpriseBtn){
surpriseBtn.addEventListener("click",()=>{

confetti({
particleCount:400,
spread:220,
origin:{y:0.6}
});

alert("💖 Happy 19th Birthday Pari Sharma! 🪽💕\n\nMay your smile always stay this beautiful. Stay funny, daring, enthusiastic, bold and passionate. Wishing you endless happiness! 🎂✨");

});
}

// Floating Balloons
function createBalloon(){

const balloon=document.createElement("div");

const colors=["🎈","🎀","🎉","💝","💖"];

balloon.innerHTML=colors[Math.floor(Math.random()*colors.length)];

balloon.style.position="fixed";
balloon.style.left=Math.random()*100+"vw";
balloon.style.bottom="-50px";
balloon.style.fontSize=(25+Math.random()*20)+"px";
balloon.style.animation="floatHeart 10s linear";

document.body.appendChild(balloon);

setTimeout(()=>{
balloon.remove();
},10000);

}

setInterval(createBalloon,1800);

// Auto Birthday Wishes
const wishes=[
"🎂 Happy Birthday Pari!",
"💖 Stay Happy Always!",
"✨ Keep Smiling!",
"💕 You are Amazing!",
"🎉 Have the Best Year Ahead!"
];

let wishIndex=0;

const wish=document.getElementById("changingWish");

if(wish){

setInterval(()=>{

wish.innerHTML=wishes[wishIndex];

wishIndex++;

if(wishIndex>=wishes.length){
wishIndex=0;
}

},3000);

}

// Firework Confetti
setInterval(()=>{

confetti({

particleCount:180,
angle:60,
spread:70,
origin:{x:0}

});

confetti({

particleCount:180,
angle:120,
spread:70,
origin:{x:1}

});

},8000);
// ==============================
// Part 3.3 (Final)
// ==============================

// Auto play music after first tap
document.addEventListener("click", () => {
    if (song && song.paused) {
        song.play().catch(() => {});
    }
}, { once: true });

// Image Animation
const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach((img, index) => {
    img.style.animation = `fadeInUp 1s ease ${index * 0.3}s forwards`;
});

// Countdown Finished
const countdown = document.getElementById("countdown");

if (countdown) {
    countdown.innerHTML = "🎂 Happy 19th Birthday Pari Sharma 🪽💕";
}

// Final Confetti Blast
setTimeout(() => {

    confetti({
        particleCount: 600,
        spread: 360,
        startVelocity: 60,
        ticks: 300,
        origin: {
            x: 0.5,
            y: 0.5
        }
    });

}, 3000);

// Footer Message
console.log("💖 Website specially made for Pari Sharma. Happy Birthday! 🎂");

// Greeting in Console
console.log(`
********************************************
      HAPPY 19TH BIRTHDAY PARI 🪽💕
********************************************
Funny 😄
Daring 🔥
Enthusiastic ✨
Bold 💪
Passionate ❤️
Have a wonderful life ahead!
********************************************
`);