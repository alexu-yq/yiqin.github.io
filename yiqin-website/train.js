// Moves the view outside the train windows, and switches the home page between English and Chinese.
const SECONDS_PER_LOOP = 110;   // larger number = slower train

const words = {
  en: {
    menu: ['Home', 'About', 'Work', 'Life', '中文'],
    line: 'I’m curious about how people move, and the digital lives they carry with them.',
    passing: 'Now passing ', cities: ['Shanghai', 'Bergen', 'Amsterdam', 'New York'],
    pause: 'Pause the train', start: 'Start the train'
  },
  zh: {
    menu: ['主页', '关于我', '个人作品', '我的生活', 'English'],
    line: '我是 Yiqin。我好奇人们如何迁移，又带着怎样的数字生活上路。',
    passing: '正在经过', cities: ['上海', '卑尔根', '阿姆斯特丹', '纽约'],
    pause: '停一会儿', start: '继续行驶'
  }
};

const $ = (id) => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let language = 'en', paused = calm.matches, city = 3, position = 8560, travelled = 0, last = 0;

function write() {
  const w = words[language];
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('.line a, .line button').forEach((el, i) => { el.textContent = w.menu[i]; });
  $('line').textContent = w.line;
  $('place').textContent = w.passing + w.cities[city];
  $('toggle').textContent = paused ? w.start : w.pause;
  $('scene').classList.toggle('still', paused);
}

// Each picture strip is shown twice, side by side, so the loop has no visible seam.
const shift = (x, length) => ((((1600 - x) % length) + length) % length - length) / (2 * length) * 100;

function draw() {
  $('mid').style.transform = `translate3d(${shift(position, 9600)}%,0,0)`;
  $('far').style.transform = `translate3d(${shift(position * 0.7, 6720)}%,0,0)`;
  $('pole').style.transform = `translate3d(${110 - (travelled * 34 + 118) % 300}%,0,0)`;
  const now = Math.floor(position / 2400) % 4;
  if (now !== city) { city = now; write(); }
}

function step(time) {
  const seconds = Math.min(0.1, (time - (last || time)) / 1000);
  last = time;
  if (!paused) {
    position = (position + seconds * 9600 / SECONDS_PER_LOOP) % 9600;
    travelled += seconds;
    draw();
  }
  requestAnimationFrame(step);
}

$('toggle').addEventListener('click', () => { paused = !paused; write(); });
$('language').addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; write(); });
calm.addEventListener('change', () => { paused = calm.matches; write(); });
write(); draw(); requestAnimationFrame(step);
