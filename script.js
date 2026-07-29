const textInput = document.getElementById('text-input');
const voiceSelect = document.getElementById('voice-select');
const rateInput = document.getElementById('rate');
const pitchInput = document.getElementById('pitch');
const volumeInput = document.getElementById('volume');
const rateValue = document.getElementById('rate-value');
const pitchValue = document.getElementById('pitch-value');
const volumeValue = document.getElementById('volume-value');
const speakBtn = document.getElementById('speak-btn');
const pauseBtn = document.getElementById('pause-btn');
const resumeBtn = document.getElementById('resume-btn');
const stopBtn = document.getElementById('stop-btn');
const clearBtn = document.getElementById('clear-btn');
const statusEl = document.getElementById('status');
const charCountEl = document.getElementById('char-count');
const voiceInfoEl = document.getElementById('voice-info');

let voices = [];

function updateStatus(message) {
  statusEl.textContent = message;
}

function updateCharacterCount() {
  charCountEl.textContent = `${textInput.value.length} characters`;
}

function updateRateLabel() {
  rateValue.textContent = `${Number(rateInput.value).toFixed(1)}x`;
}

function updatePitchLabel() {
  pitchValue.textContent = `${Number(pitchInput.value).toFixed(1)}x`;
}

function updateVolumeLabel() {
  volumeValue.textContent = `${Number(volumeInput.value).toFixed(1)}x`;
}

function updatePlaybackButtons() {
  const isSpeaking = window.speechSynthesis.speaking;
  const isPaused = window.speechSynthesis.paused;

  pauseBtn.disabled = !isSpeaking || isPaused;
  resumeBtn.disabled = !isPaused;
  stopBtn.disabled = !isSpeaking && !isPaused;
}

function updateVoiceInfo() {
  const selectedVoice = voices.find((voice) => voice.name === voiceSelect.value);

  if (selectedVoice) {
    voiceInfoEl.textContent = `Selected voice: ${selectedVoice.name} • ${selectedVoice.lang}`;
  } else {
    voiceInfoEl.textContent = 'Voice info will appear here.';
  }
}

function populateVoices() {
  voices = window.speechSynthesis.getVoices();
  voiceSelect.innerHTML = '';

  const savedVoiceName = localStorage.getItem('tts-selected-voice');

  voices.forEach((voice) => {
    const option = document.createElement('option');
    option.textContent = `${voice.name} (${voice.lang})`;
    option.value = voice.name;

    if (savedVoiceName && voice.name === savedVoiceName) {
      option.selected = true;
    } else if (!savedVoiceName && voice.default) {
      option.selected = true;
    }

    voiceSelect.appendChild(option);
  });

  updateVoiceInfo();
}

function speakText() {
  const text = textInput.value.trim();

  if (!text) {
    updateStatus('Please type something first.');
    return;
  }

  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = voices.find((voice) => voice.name === voiceSelect.value);

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  utterance.rate = Number(rateInput.value);
  utterance.pitch = Number(pitchInput.value);
  utterance.volume = Number(volumeInput.value);

  utterance.onstart = () => {
    updateStatus('Speaking...');
    updatePlaybackButtons();
  };
  utterance.onend = () => {
    updateStatus('Finished speaking.');
    updatePlaybackButtons();
  };
  utterance.onerror = () => {
    updateStatus('Speech failed. Please try again.');
    updatePlaybackButtons();
  };
  utterance.onpause = () => {
    updateStatus('Paused.');
    updatePlaybackButtons();
  };
  utterance.onresume = () => {
    updateStatus('Resumed.');
    updatePlaybackButtons();
  };

  window.speechSynthesis.speak(utterance);
  updatePlaybackButtons();
}

function stopSpeech() {
  window.speechSynthesis.cancel();
  updateStatus('Stopped.');
  updatePlaybackButtons();
}

function pauseSpeech() {
  if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    window.speechSynthesis.pause();
  }
}

function resumeSpeech() {
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
}

function clearText() {
  textInput.value = '';
  updateCharacterCount();
  updateStatus('Text cleared.');
}

textInput.addEventListener('input', updateCharacterCount);
rateInput.addEventListener('input', updateRateLabel);
pitchInput.addEventListener('input', updatePitchLabel);
volumeInput.addEventListener('input', updateVolumeLabel);
voiceSelect.addEventListener('change', () => {
  localStorage.setItem('tts-selected-voice', voiceSelect.value);
  updateVoiceInfo();
});
speakBtn.addEventListener('click', speakText);
pauseBtn.addEventListener('click', pauseSpeech);
resumeBtn.addEventListener('click', resumeSpeech);
stopBtn.addEventListener('click', stopSpeech);
clearBtn.addEventListener('click', clearText);

if ('speechSynthesis' in window) {
  populateVoices();
  window.speechSynthesis.onvoiceschanged = populateVoices;
} else {
  speakBtn.disabled = true;
  pauseBtn.disabled = true;
  resumeBtn.disabled = true;
  stopBtn.disabled = true;
  clearBtn.disabled = true;
  updateStatus('Speech synthesis is not supported in this browser.');
}

updateCharacterCount();
updateRateLabel();
updatePitchLabel();
updateVolumeLabel();
updatePlaybackButtons();
