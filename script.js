// Student information
const studentName = "Jaylord Balucos";
const age = 17;
const gradeSection = "Grade 11 - ICT A";
const favoriteSubject = "Mabisang Komunikasyon";

// Display information in the browser console
console.log("STUDENT PROFILE");
console.log("Name: " + studentName);
console.log("Age: " + age);
console.log("Grade and Section: " + gradeSection);
console.log("Favorite Subject: " + favoriteSubject);

/*
This JavaScript program displays the student's
personal information and adds an interactive button.
*/

// Select the button and message elements
const myButton = document.getElementById("myButton");
const message = document.getElementById("message");

// Show a welcome message when the button is clicked
myButton.addEventListener("click", function() {
    message.textContent = "Keep reaching your dreams, " + studentName + "!";
});
