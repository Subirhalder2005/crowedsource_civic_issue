// login.js

const loginBtn = document.querySelector("button");

loginBtn.addEventListener("click", () => {

    const mobileNumber =
    document.querySelector("input").value;

    if (mobileNumber.length !== 10) {
        alert("Please enter a valid 10-digit mobile number");
        return;
    }

    alert("Mobile Number Verified Successfully");

    localStorage.setItem(
        "userMobile",
        mobileNumber
    );

    window.location.href = "index.html";
});