// Uçan kalpler animasyonu
setInterval(() => {
  let heart = document.createElement("div");
  heart.classList.add("heart");
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = Math.random() * 100 + "vh";
  heart.style.animationDuration = (3 + Math.random() * 3) + "s";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 500);

// Evet butonu tıklanınca
document.getElementById("evetBtn").onclick = function() {
  const cevap = document.getElementById("cevap");
  const yazı = document.getElementById("cevapYazi");
  const kedi = document.getElementById("kedi");

  cevap.classList.remove("hidden");
  yazı.innerText = "Seni çok seviyorummm 💖";
  kedi.src = "kalp_tutan_kedi.gif"; // kendi indirdiğin GIF
  kedi.classList.remove("hidden");

  // Müzik çal
  const music = document.getElementById("music");
  music.play();
}

// Hayır butonu tıklanınca
document.getElementById("hayırBtn").onclick = function() {
  const cevap = document.getElementById("cevap");
  const yazı = document.getElementById("cevapYazi");
  const kedi = document.getElementById("kedi");

  cevap.classList.remove("hidden");
  yazı.innerText = "";
  kedi.src = "uzgun_kedi.gif"; // kendi indirdiğin GIF
  kedi.classList.remove("hidden");

  // Müzik çal
  const music = document.getElementById("music");
  music.play();
}
