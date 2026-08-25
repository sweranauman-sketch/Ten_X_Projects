let speech = new SpeechSynthesisUtterance();
let voices = [];
let voiceSelect = document.querySelector("select");
let textarea = document.querySelector("textarea");
let button = document.querySelector("button");


// -------------------------
// LOAD AVAILABLE VOICES
// -------------------------

function loadVoices() {

    voices = window.speechSynthesis.getVoices();

    // If voices haven't loaded yet, stop here
    if (voices.length === 0) {
        return;
    }

    // Clear old options
    voiceSelect.innerHTML = "";

    // Add every voice to the dropdown
    voices.forEach((voice, i) => {

        let option = new Option(voice.name, i);

        voiceSelect.options[i] = option;

    });

    // Set the first voice as the default voice
    speech.voice = voices[0];
}


// Load voices
loadVoices();


// Some browsers load voices later
window.speechSynthesis.onvoiceschanged = loadVoices;


// -------------------------
// CHANGE VOICE
// -------------------------

voiceSelect.addEventListener("change", () => {

    // Change the selected voice
    speech.voice = voices[voiceSelect.value];

    // Only restart if speech is currently playing
    if (window.speechSynthesis.speaking) {

        let currentText = speech.text;

        window.speechSynthesis.cancel();

        speech = new SpeechSynthesisUtterance(currentText);

        speech.voice = voices[voiceSelect.value];

        window.speechSynthesis.speak(speech);
    }
});


// -------------------------
// LISTEN BUTTON
// -------------------------

button.addEventListener("click", () => {

    let text = textarea.value.trim();


    // Check if textarea is empty
    if (text === "") {

        alert("Please write something first!");

        return;
    }


    // Check if voices are available
    if (voices.length === 0) {

        alert("No voices are available right now. Please try again.");

        return;
    }


    // Put user's text into speech object
    speech.text = text;


    // Stop any speech that is already playing
    window.speechSynthesis.cancel();


    // Speak the text
    window.speechSynthesis.speak(speech);

});


// -------------------------
// SPEECH ERROR HANDLING
// -------------------------

speech.onerror = (event) => {

    console.error("Speech error:", event.error);

    alert("Sorry, something went wrong while speaking.");

};

