function showMessage() {
    alert("Welcome to Happy Paws Pet Hostel!");
}

function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "") {
        alert("Please enter your name");
        return false;
    }

    if (email === "") {
        alert("Please enter your email");
        return false;
    }

    alert("Your form has been submitted successfully!");
    return true;
}
