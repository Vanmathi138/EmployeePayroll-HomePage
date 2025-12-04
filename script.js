document.querySelector(".submit-btn").addEventListener("click", function (event) {
    event.preventDefault(); 

    let nameInput = document.getElementById("name").value.trim();
    let namePattern = /^[A-Z][a-zA-Z]{2,}$/;

    if (!namePattern.test(nameInput)) {
        alert("Invalid Name!\n\nName must start with a Capital letter and must have at least 3 characters.");
        return;
    }

    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;

    if (!day || !month || !year) {
        alert("Please select a valid Start Date.");
        return;
    }

    let fullDate = new Date(`${month} ${day}, ${year}`);
    let today = new Date();

    fullDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (fullDate > today) {
        alert("Start Date cannot be a future date.");
        return;
    }

    let diffInDays = (today - fullDate) / (1000 * 60 * 60 * 24);

    if (diffInDays > 30) {
        alert("Start Date must be within 30 days from today.");
        return;
    }

    alert("Form submitted successfully!");
});
