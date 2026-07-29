# Text to Speech App

## Project goal
This mini project demonstrates three important web development concepts in a simple and practical way:
- HTML forms and controls
- Event handling
- JavaScript DOM manipulation
- Browser-based speech synthesis with the Web Speech API

## What the app does
This app lets you:
- type text into a textarea
- choose a browser voice from a dropdown
- adjust speaking rate, pitch, and volume
- speak, pause, resume, stop, and clear the text
- see live updates such as the character counter and status messages

## Project plan
1. Build a clean HTML form with inputs and buttons.
2. Use JavaScript to listen for user events.
3. Use the Web Speech API to speak the entered text.
4. Update the page dynamically whenever the user changes settings or clicks buttons.

## Main concepts you will learn
### 1. HTML forms and controls
The app uses:
- textarea for user text input
- select for choosing a voice
- input type="range" for rate, pitch, and volume
- buttons for actions like Speak and Stop

These controls are created in the HTML file and connected to JavaScript later.

### 2. Event handling
The app listens for events such as:
- input events on the textarea
- change events on the select element
- click events on buttons
- input events from sliders

This is how the page reacts to user actions.

### 3. JavaScript DOM manipulation
The script changes the page content in real time by updating:
- the character counter
- the status text
- the current voice information
- button disabled states

This is a core DOM concept in JavaScript.

### 4. Web Speech API
The app uses the browser's speech synthesis API to produce spoken audio.
Important parts include:
- SpeechSynthesisUtterance: creates the speech request
- speechSynthesis.speak(): starts speaking
- speechSynthesis.pause(): pauses playback
- speechSynthesis.resume(): resumes playback
- speechSynthesis.cancel(): stops immediately

## File structure
- index.html — the app layout and form controls
- styles.css — styling for the interface
- script.js — event handlers, DOM updates, and speech logic
- README.md — project guide and learning notes

## How to run
Open the project folder in a browser and launch index.html directly, or start a simple local server:

```bash
cd d:/Projects/text-to-speech-app
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## How to customize voice
There are two different meanings of “custom voice”:

### A. Change the voice already available in the browser
You can choose from the voices that the browser exposes. These are usually system voices installed on your computer.

In the app, this is done by:
- loading voices from speechSynthesis.getVoices()
- showing them in the select dropdown
- applying the selected voice to the utterance

Example idea:
```javascript
const voices = window.speechSynthesis.getVoices();
const selectedVoice = voices.find((voice) => voice.name === 'Google US English');
utterance.voice = selectedVoice;
```

### B. Add a truly custom voice (your own voice or a brand-new voice)
The built-in Web Speech API does not let you upload your own recorded voice directly in a simple browser app.
To use a custom voice, you usually need one of these options:
- a third-party speech API such as Azure Speech, ElevenLabs, or Google Cloud Text-to-Speech
- a backend server that sends text to the API and returns audio
- a custom audio player that plays the returned file

### Simple customization options in this app
You can already customize the speech experience by changing:
- voice selection
- rate
- pitch
- volume

These are the easiest browser-based customizations.

## Suggested next improvements
- add a dark/light theme toggle
- add a text preview box
- add a download button for generated audio
- connect to an external speech service for more voices

## Learning summary
This project teaches you how a basic web app can:
- collect user input with HTML forms
- respond to events with JavaScript
- update the page dynamically with DOM manipulation
- use browser speech features to create interactive experiences
