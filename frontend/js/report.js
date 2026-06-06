// report.js

let latitude = "";
let longitude = "";

// Get Live Location

navigator.geolocation.getCurrentPosition(
    function(position) {

        latitude = position.coords.latitude;
        longitude = position.coords.longitude;

        document.getElementById("location").innerHTML =
            `Latitude: ${latitude}<br>
             Longitude: ${longitude}`;
    },
    function() {
        alert("Unable to fetch location");
    }
);

// Voice Input

/*function startVoice() {

    const recognition =
        new webkitSpeechRecognition();

    recognition.lang = "en-IN";

    recognition.start();

    recognition.onresult = function(event) {

        document.querySelector("textarea").value =
            event.results[0][0].transcript;
    };
}*/

function startVoice() {

    if (
        "webkitSpeechRecognition" in window ||
        "SpeechRecognition" in window
    ) {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;
    
        const recognition = new SpeechRecognition();
    
        recognition.lang = "en-IN"; // English (India)
        recognition.continuous = false;
        recognition.interimResults = false;
    
        voiceBtn.addEventListener("click", () => {
            recognition.start();
            voiceBtn.innerText = "🎙️ Listening...";
        });
    
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            complaintText.value = transcript;
            voiceBtn.innerText = "🎤 Voice Input";
        };
    
        recognition.onerror = (event) => {
            alert("Voice recognition error: " + event.error);
            voiceBtn.innerText = "🎤 Voice Input";
        };
    
        recognition.onend = () => {
            voiceBtn.innerText = "🎤 Voice Input";
        };
    } else {
        voiceBtn.disabled = true;
        voiceBtn.innerText = "Voice Not Supported";
    }
}

// Submit Complaint

document.querySelector(".submit-btn")
.addEventListener("click", () => {

    const description =
        document.querySelector("textarea").value;

    const imageFile =
        document.getElementById("imageInput").files[0];

    if (!imageFile) {
        alert("Please upload an image.");
        return;
    }

    const complaintId =
        "USK" + Math.floor(Math.random() * 100000);

    const reader = new FileReader();

    reader.onload = function(event) {

        const complaint = {
            complaintId,
            description,
            image: event.target.result,
            latitude,
            longitude,
            status: "Pending",
            date: new Date().toLocaleString()
        };

        localStorage.setItem(
            complaintId,
            JSON.stringify(complaint)
        );

        alert(
            `Complaint Submitted Successfully\nComplaint ID: ${complaintId}`
        );
    };

    reader.readAsDataURL(imageFile);
});