// Dark / Light Mode
const themeToggle = document.querySelector('.theme-toggle');

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if(document.body.classList.contains('dark')){
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// Weekly Study Streak
const today = new Date();
const todayStr = today.toDateString();
let lastVisit = localStorage.getItem('lastVisit');
let streak = parseInt(localStorage.getItem('streak')) || 0;

if (lastVisit) {
  const lastDate = new Date(lastVisit);
  const diff = Math.floor((today - lastDate) / (1000*60*60*24));

  if (diff === 1) {
    streak = Math.min(streak + 1, 7); // max 7-day streak
  } else if (diff > 1) {
    streak = 1; // streak broken
  }
} else {
  streak = 1; // first visit
}

localStorage.setItem('streak', streak);
localStorage.setItem('lastVisit', todayStr);

document.getElementById('streak-count').innerText = streak;
