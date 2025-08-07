// =========================
// 1. Form Submission & Summarization
// =========================

document.getElementById('summarizerForm').addEventListener('submit', function (event) {
    event.preventDefault();
    
    // Get video URL from the form
    const videoUrl = document.getElementById('videoUrl').value.trim();
    
    // Validate the URL (basic validation for a YouTube link)
    if (!videoUrl.includes('youtube.com') && !videoUrl.includes('youtu.be')) {
        alert('Please enter a valid YouTube URL');
        return;
    }

    // Fetch and display the summary
    fetchSummary(videoUrl);
});

async function fetchSummary(videoUrl) {
    const loadingIndicator = document.getElementById('loadingIndicator');
    loadingIndicator.style.display = 'block';
    document.getElementById('summaryContainer').style.display = 'none';
    
    try {
        // Make an API call to the backend to fetch the summary
        const response = await fetch('http://localhost:5000/summarize', { // Ensure this matches your backend URL
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: videoUrl }),
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || Server error: ${response.status});
        }
        
        const data = await response.json();
        document.getElementById('transcriptSummary').textContent = data.summary;
        document.getElementById('summaryContainer').style.display = 'block';
    } catch (error) {
        alert(Failed to fetch summary: ${error.message});
        console.error(error);
    } finally {
        loadingIndicator.style.display = 'none';
    }
}

// =========================
// 2. AI Chat Modal Functionality
// =========================

// Get elements
const aiChatBtn = document.getElementById('aiChatBtn');
const aiChatModal = document.getElementById('aiChatModal');
const closeModal = document.querySelector('.close-modal');
const aiChatForm = document.getElementById('aiChatForm');
const aiChatInput = document.getElementById('aiChatInput');
const aiChatMessages = document.getElementById('aiChatMessages');

// Open AI Chat Modal
aiChatBtn.addEventListener('click', () => {
    aiChatModal.style.display = 'block';
});

// Close AI Chat Modal
closeModal.addEventListener('click', () => {
    aiChatModal.style.display = 'none';
});

// Close modal when clicking outside the modal content
window.addEventListener('click', (event) => {
    if (event.target == aiChatModal) {
        aiChatModal.style.display = 'none';
    }
});

// Handle AI Chat Form Submission
aiChatForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const userMessage = aiChatInput.value.trim();
    if (userMessage === '') return;

    // Display user message
    aiChatMessages.innerHTML += <div class="user-message">${userMessage}</div>;
    aiChatInput.value = '';

    try {
        // Make an API call to the backend AI chat endpoint
        const response = await fetch('http://localhost:5000/chat', { // Ensure this matches your backend URL
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: userMessage }),
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || Server error: ${response.status});
        }
        
        const data = await response.json();
        const aiReply = data.reply;
        aiChatMessages.innerHTML += <div class="ai-message">${aiReply}</div>;
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight; // Auto-scroll to latest message
    } catch (error) {
        aiChatMessages.innerHTML += <div class="error-message">Error: ${error.message}</div>;
        console.error(error);
    }
});

// =========================
// 3. Language Toggle Functionality
// =========================

const languageBtn = document.getElementById('languageBtn');
let currentLanguage = 'en'; // Default language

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
    document.getElementById('loadingIndicator').querySelector('p').textContent = 'Cargando resumen...';
    // Update AI Chat Modal texts if necessary
}

function switchToEnglish() {
    currentLanguage = 'en';
    document.querySelector('h1').textContent = 'YouTube Transcript Summarizer';
    document.querySelector('label[for="videoUrl"]').textContent = 'Enter YouTube Video URL:';
    document.querySelector('button[type="submit"]').textContent = 'Summarize Transcript';
    document.getElementById('summaryContainer').querySelector('h2').textContent = 'Transcript Summary';
    document.getElementById('loadingIndicator').querySelector('p').textContent = 'Loading summary...';
    // Update AI Chat Modal texts if necessary
}

// =========================
// 4. Speaker Functionality
// =========================

const speakerBtn = document.getElementById('speakerBtn');

speakerBtn.addEventListener('click', () => {
    const summaryText = document.getElementById('transcriptSummary').textContent.trim();
    if (summaryText === 'Summary will appear here...') {
        alert('Please generate a summary first.');
        return;
    }

    // Initialize Speech Synthesis
    const utterance = new SpeechSynthesisUtterance(summaryText);
    utterance.lang = currentLanguage === 'en' ? 'en-US' : 'es-ES';
    speechSynthesis.speak(utterance);
});