// --- ① 時計を動かす機能 ---
function updateClock() {
  const now = new Date(); // 現在時刻を取得
  const h = String(now.getHours()).padStart(2, '0');   // 2桁にする
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  
  document.getElementById('clock').innerText = `${h}:${m}:${s}`;
}
// 1秒(1000ミリ秒)ごとにupdateClockを実行
setInterval(updateClock, 1000);
updateClock(); // 初回読み込み時にも即座に時刻を表示する

// --- ② ランダム背景色 ---
const randomBtn = document.getElementById('random-bg-btn');
randomBtn.addEventListener('click', () => {
  const h = Math.floor(Math.random() * 360); // 色相(0-360)をランダムに
  document.body.style.backgroundColor = `hsl(${h}, 70%, 80%)`;
});

// --- ③ ダークモード切替 ---
const darkBtn = document.getElementById('dark-mode-btn');
darkBtn.addEventListener('click', () => {
  // bodyに dark-theme クラスがあれば消し、なければ付ける
  document.body.classList.toggle('dark-theme');
});