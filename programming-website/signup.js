document.addEventListener('DOMContentLoaded', () => {
    const loginToggle = document.getElementById('login-toggle');
    const signupToggle = document.getElementById('signup-toggle');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    loginToggle.addEventListener('click', () => {
        loginToggle.classList.add('active');
        signupToggle.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    });

    signupToggle.addEventListener('click', () => {
        signupToggle.classList.add('active');
        loginToggle.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // Remove path selection if present
    const oldPathField = signupForm.querySelector('div');
    if (oldPathField && oldPathField.textContent && oldPathField.textContent.includes('Choose your path')) {
        oldPathField.remove();
    }

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = e.target.querySelector('input[type="text"]').value;
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;
        const path = localStorage.getItem('signupPath');
        if (!path) {
            alert('Please choose a path from the home page.');
            window.location.href = 'index.html';
            return;
        }

        // In a real application, you would send this to a server.
        // Here, we'll simulate it with local storage.
        const users = JSON.parse(localStorage.getItem('users')) || [];

        if (users.find(user => user.email === email)) {
            alert('User with this email already exists!');
            return;
        }

        const newUser = { username, email, password, path, progress: { currentLesson: 0, totalLessons: 4 } };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        alert('Sign up successful! Redirecting to your dashboard...');
        window.location.href = 'dashboard.html';
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        const password = e.target.querySelector('input[type="password"]').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(user => user.email === email && user.password === password);

        if (user) {
            alert('Login successful!');
            // Save current user and redirect to dashboard
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'dashboard.html'; 
        } else {
            alert('Invalid credentials!');
        }
    });
}); 