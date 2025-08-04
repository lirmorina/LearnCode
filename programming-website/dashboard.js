// Dashboard logic
const user = JSON.parse(localStorage.getItem('currentUser')) || {};
const usernameDiv = document.getElementById('dashboard-username');
const pathTitle = document.getElementById('dashboard-path-title');
const lessonList = document.getElementById('lesson-list');
const modalOverlay = document.getElementById('modal-overlay');
const closeModalBtn = document.getElementById('close-modal');
const progressBar = document.getElementById('progress-bar');
const progressPercent = document.getElementById('progress-percent');
const currentLessonDiv = document.getElementById('current-lesson');
const deleteAccountBtn = document.getElementById('delete-account-btn');

// Define lessons
const lessons = {
  frontend: ["HTML", "CSS", "JavaScript", "React.js"],
  backend: ["Node.js", "MySQL", "Express.js", "MongoDB"]
};

// Redirect if user not found
if (!user.username || !user.path) {
  window.location.href = 'signup.html';
}

// Set user info
usernameDiv.textContent = user.username;
pathTitle.textContent =
  user.path === 'frontend'
    ? 'Front-End Web Development'
    : 'Back-End Web Development';

// Get lesson progress
const userLessons = lessons[user.path];
const progress = user.progress || {
  currentLesson: 0,
  totalLessons: userLessons.length
};

// Render lesson list
lessonList.innerHTML = '';
userLessons.forEach((lesson, idx) => {
  const li = document.createElement('li');
  const lessonFile = `lesson-${lesson.toLowerCase().replace(/[^a-z0-9]/g, '')}.html`;

  if (idx <= progress.currentLesson) {
    const a = document.createElement('a');
    a.href = lessonFile;
    a.textContent = lesson;
    a.style.color = 'inherit';
    a.style.textDecoration = 'none';
    li.appendChild(a);
  } else {
    li.textContent = lesson;
    li.style.opacity = '0.5';
    li.title = 'Complete previous lessons to unlock';
  }

  if (idx < progress.currentLesson) {
    li.classList.add('completed');
  }

  lessonList.appendChild(li);
});

// Modal logic
usernameDiv.addEventListener('click', () => {
  const percent = Math.round((progress.currentLesson / progress.totalLessons) * 100);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  progressBar.setAttribute('stroke-dasharray', circumference);
  progressBar.setAttribute('stroke-dashoffset', circumference - (percent / 100) * circumference);
  progressPercent.textContent = percent + '%';

  currentLessonDiv.textContent =
    progress.currentLesson >= progress.totalLessons
      ? 'All lessons completed!'
      : `Current Lesson: ${userLessons[progress.currentLesson]}`;

  modalOverlay.classList.add('active');
});

closeModalBtn.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('active');
  }
});

// Delete account logic
if (deleteAccountBtn) {
  deleteAccountBtn.addEventListener('click', function () {
    if (confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const updatedUsers = users.filter(u => u.email !== user.email);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      localStorage.removeItem('currentUser');
      alert('Account deleted.');
      window.location.href = 'signup.html';
    }
  });
}