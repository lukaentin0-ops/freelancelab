document.addEventListener('DOMContentLoaded', () => {
    // Exercise data - in a real app, this would come from the backend via API
    const exerciseData = {
        module: 'word',
        exercise: 'format_business_letter',
        rawText: `john doe
123 business rd
new york, ny 10001
august 10, 2026
to whom it may concern

i am writing to inquire about your services

please let me know your rates

sincerely

john doe`,
        instructions: "Take the following raw text and format it as a professional business letter using proper heading, date, recipient address, subject line, body, and signature."
    };

    // DOM elements
    const rawTextArea = document.getElementById('raw-text-area');
    const editorArea = document.getElementById('editor-area');
    const instructionsEl = document.getElementById('exercise-instructions');
    const submitBtn = document.getElementById('submit-btn');
    const resetBtn = document.getElementById('reset-btn');
    const clearBtn = document.getElementById('clear-btn');
    const feedbackArea = document.getElementById('feedback-area');
    const fontFamilySelect = document.getElementById('font-family');

    // Initialize exercise
    instructionsEl.textContent = exerciseData.instructions;
    rawTextArea.textContent = exerciseData.rawText;
    editorArea.innerHTML = exerciseData.rawText.replace(/\n/g, '<br>'); // Convert newlines to <br> for initial display

    // Formatting functions
    window.formatBold = () => document.execCommand('bold', false, null);
    window.formatItalic = () => document.execCommand('italic', false, null);
    window.formatUnderline = () => document.execCommand('underline', false, null);
    window.formatAlignLeft = () => document.execCommand('justifyLeft', false, null);
    window.formatAlignCenter = () => document.execCommand('justifyCenter', false, null);
    window.formatAlignRight = () => document.execCommand('justifyRight', false, null);
    window.formatFontSize = (size) => document.execCommand('fontSize', false, size);
    window.changeFontFamily = () => {
        const selectedFont = fontFamilySelect.value;
        document.execCommand('fontName', false, selectedFont);
    };

    // Event listeners
    clearBtn.addEventListener('click', () => {
        document.execCommand('removeFormat', false, null);
    });

    resetBtn.addEventListener('click', () => {
        editorArea.innerHTML = exerciseData.rawText.replace(/\n/g, '<br>');
    });

    submitBtn.addEventListener('click', async () => {
        // Disable button during submission
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        
        try {
            const userSubmission = editorArea.innerHTML;
            
            // Send to backend API for evaluation
            const response = await fetch('http://127.0.0.1:8000/api/v1/simulation/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    module: exerciseData.module,
                    exercise: exerciseData.exercise,
                    user_submission: userSubmission,
                    raw_data: exerciseData.rawText
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            // Display feedback
            feedbackArea.innerHTML = `
                <h3>Evaluation Results</h3>
                <p><strong>Score:</strong> ${result.score}%</p>
                <p><strong>Feedback:</strong> ${result.feedback}</p>
                ${result.criteria && result.criteria.length > 0 ? `
                    <h4>Criteria Breakdown:</h4>
                    <ul>
                        ${result.criteria.map(criterion => `
                            <li class="${criterion.passed ? '' : 'failed'}">
                                ${criterion.passed ? '���' : '���'} ${criterion.description}
                            </li>
                        `).join('')}
                    </ul>
                ` : ''}
                
                ${result.score >= 80 ? `
                    <p style="color: #27ae60; font-weight: bold;">Great job! You're ready for the next exercise.</p>
                ` : result.score >= 60 ? `
                    <p style="color: #f39c12; font-weight: bold;">Good effort! Review the feedback and try again.</p>
                ` : `
                    <p style="color: #e74c3c; font-weight: bold;">Keep practicing! Focus on the areas marked for improvement.</p>
                `}
            `;
            
            // Scroll to feedback
            feedbackArea.scrollIntoView({ behavior: 'smooth' });
            
        } catch (error) {
            console.error('Error:', error);
            feedbackArea.innerHTML = `
                <div style="background: #e74c3c; color: white; padding: 1rem; border-radius: 4px;">
                    <h3>Error</h3>
                    <p>Unable to connect to the evaluation service. Please make sure the server is running and try again.</p>
                    <p>Error details: ${error.message}</p>
                </div>
            `;
        } finally {
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit for Evaluation';
        }
    });

    // Optional: Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            e.preventDefault();
            submitBtn.click();
        }
    });
});