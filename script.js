function analyzeText() {
    const text = document.getElementById('inputText').value;
    
    if (text.trim() === '') {
        document.getElementById('result').innerHTML = '<p style="color: #999;">Please enter some text first.</p>';
        return;
    }

    // Count letters (excluding spaces and punctuation)
    const letters = text.replace(/[^a-zA-Z]/g, '').length;
    
    // Count spaces
    const spaces = (text.match(/ /g) || []).length;
    
    // Count total characters (excluding newlines and tabs)
    const totalChars = text.replace(/[\n\r\t]/g, '').length;
    
    // Count words
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;
    
    // Get unique words without sorting
    const uniqueWords = [...new Set(words.map(word => word.toLowerCase().replace(/[^a-zA-Z0-9]/g, '').trim()))].filter(w => w.length > 0);

    // Build the result HTML
    let resultHTML = `
        <div class="stats-grid">
            <div class="stat-box">
                <span class="stat-number">${letters}</span>
                <span class="stat-label">Letters</span>
            </div>
            <div class="stat-box">
                <span class="stat-number">${spaces}</span>
                <span class="stat-label">Spaces</span>
            </div>
            <div class="stat-box">
                <span class="stat-number">${totalChars}</span>
                <span class="stat-label">Total Characters</span>
            </div>
            <div class="stat-box">
                <span class="stat-number">${wordCount}</span>
                <span class="stat-label">Words</span>
            </div>
        </div>
    `;

    document.getElementById('result').innerHTML = resultHTML;
    
    // Add organized words outside the result box
    const organizedSection = document.getElementById('organizedWords');
    organizedSection.innerHTML = `
        <h3>Organized Words (Duplicate removed)</h3>
        <div style="line-height: 1.8;">${uniqueWords.join(' ')}</div>
    `;
    organizedSection.style.display = 'block';
}

function clearText() {
    document.getElementById('inputText').value = '';
    document.getElementById('result').innerHTML = '';
    document.getElementById('organizedWords').innerHTML = '';
    document.getElementById('organizedWords').style.display = 'none';
}

function copyText() {
    const organizedDiv = document.getElementById('organizedWords');
    
    if (!organizedDiv || organizedDiv.style.display === 'none') {
        alert('No text to copy!');
        return;
    }

    // Get just the sentence part (skip the h3)
    const sentenceDiv = organizedDiv.querySelector('div');
    const text = sentenceDiv ? sentenceDiv.innerText : '';
    
    if (text.trim() === '') {
        alert('No text to copy!');
        return;
    }

    navigator.clipboard.writeText(text).then(() => {
        // Remove any existing notification first
        const existingNotification = document.querySelector('.copy-notification');
        if (existingNotification) {
            document.body.removeChild(existingNotification);
        }

        const notification = document.createElement('div');
        notification.className = 'copy-notification';
        notification.innerHTML = '✓ Copied to Clipboard!';
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }).catch(err => {
        alert('Failed to copy text');
    });
}
// Auto-analyze as user types (optional)
document.getElementById('inputText').addEventListener('input', function() {
    if (this.value.trim() !== '') {
        analyzeText();
    }
});