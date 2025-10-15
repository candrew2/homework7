// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", () => {

// Verify Integration
console.log('Hello World!');

// Alert when resume is downloaded
const resumeButton = document.querySelector('.btn.btn-warning');

resumeButton.addEventListener('click', () => {
  alert('Your resume is downloaded successfully!');
});

// Define variables
const name = "Conner Andrews";
let hasDownloadedResume = false;

// Update logic to prevent many alerts
resumeButton.addEventListener('click', () => {
    if (!hasDownloadedResume) {
        alert('Resume has successfully been downloaded!');
        hasDownloadedResume = true;
    }
});

// Personalized greeting
function showGreeting(username) {
    return "Hello, my name is " + username + "! Welcome to my portfolio!";
}

const greetingElement = document.getElementById('greetingMessage');
greetingElement.textContent = showGreeting(name);

// Calculate days until deadline
function daysUntilDeadline(deadlineDate) {
    const today = new Date();
    const deadline = new Date(deadlineDate);
    const difference = deadline.getTime() - today.getTime();
    const daysRemaining = Math.ceil(difference / (1000 * 3600 * 24));
    return daysRemaining;
}

const deadlineMessage = document.getElementById('deadlineMessage');
if (deadlineMessage) {
    const daysLeft = daysUntilDeadline("2025-12-04");
    deadlineMessage.textContent = `Days remaining until project deadline: ${daysLeft}`;
    console.log(`Days remaining until project deadline: ${daysLeft}`);
}

})