document.getElementById('summarizerForm').addEventListener('submit', function (event) {
    event.preventDefault();
    
    // Get video URL from the form
    const videoUrl = document.getElementById('videoUrl').value;
    
    // Validate the URL (basic validation for a YouTube link)
    if (!videoUrl.includes('youtube.com') && !videoUrl.includes('youtu.be')) {
        alert('Please enter a valid YouTube URL');
        return;
    }

    // Fetch and display the summary
    fetchSummary(videoUrl);
});

// Enhanced fetchSummary with Error Handling
async function fetchSummary(videoUrl) {
    try {
        // Replace 'YOUR_API_ENDPOINT' with your actual API endpoint
        const response = await fetch('http://localhost:5000/api/summarize', { // Update with your API URL
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: videoUrl }),
        });
        
        if (!response.ok) {
            throw new Error(Server error: ${response.status});
        }
        
        const data = await response.json();
        document.getElementById('transcriptSummary').textContent = data.summary;
        document.getElementById('summaryContainer').style.display = 'block';
    } catch (error) {
        alert(Failed to fetch summary: ${error.message});
        console.error(error);
    }
}

// AI Chat Button Functionality
const aiChatBtn = document.getElementById('aiChatBtn');
const aiChatModal = document.getElementById('aiChatModal');
const closeModal = document.querySelector('.close-modal');

aiChatBtn.addEventListener('click', () => {
    aiChatModal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    aiChatModal.style.display = 'none';
});

// Close the modal when clicking outside of the modal content
window.addEventListener('click', (event) => {
    if (event.target == aiChatModal) {
        aiChatModal.style.display = 'none';
    }
});

// Language Change Functionality
const languageBtn = document.getElementById('languageBtn');
let currentLanguage = 'en';

languageBtn.addEventListener('click', () => {
    if (currentLanguage === 'en') {
        switchToSpanish();
    } else {
        switchToEnglish();
    }
});

function switchToSpanish() {
    currentLanguage = 'es';
    document.querySelector('h1').textContent = 'Resumidor de Transcripciones de YouTube';
    document.querySelector('label[for="videoUrl"]').textContent = 'Ingrese la URL del video de YouTube:';
    document.querySelector('button[type="submit"]').textContent = 'Resumir Transcripción';
    document.getElementById('summaryContainer').querySelector('h2').textContent = 'Resumen de la Transcripción';
}

function switchToEnglish() {
    currentLanguage = 'en';
    document.querySelector('h1').textContent = 'YouTube Transcript Summarizer';
    document.querySelector('label[for="videoUrl"]').textContent = 'Enter YouTube Video URL:';
    document.querySelector('button[type="submit"]').textContent = 'Summarize Transcript';
    document.getElementById('summaryContainer').querySelector('h2').textContent = 'Transcript Summary';
}

// Speaker Button Functionality
const speakerBtn = document.getElementById('speakerBtn');

speakerBtn.addEventListener('click', () => {
    const summaryText = document.getElementById('transcriptSummary').textContent;
    if (summaryText.trim() === 'Summary will appear here...') {
        alert('Please generate a summary first.');
        return;
    }

    // Initialize Speech Synthesis
    const utterance = new SpeechSynthesisUtterance(summaryText);
    utterance.lang = currentLanguage === 'en' ? 'en-US' : 'es-ES';
    speechSynthesis.speak(utterance);
});