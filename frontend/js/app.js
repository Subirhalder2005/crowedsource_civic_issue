// Get Live Location

navigator.geolocation.getCurrentPosition(
    function(position){

        document.getElementById("location")
        .innerHTML =
        "Latitude: " +
        position.coords.latitude +
        "<br>Longitude: " +
        position.coords.longitude;
    }
);

// Voice Input

function startVoice(){

    const recognition =
    new webkitSpeechRecognition();

    recognition.lang = "en-IN";

    recognition.start();

    recognition.onresult = function(event){

        document.querySelector("textarea")
        .value =
        event.results[0][0].transcript;
    };
}