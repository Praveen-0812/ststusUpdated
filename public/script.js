document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const inputSection = document.querySelector('.input-section');
    const outputSection = document.getElementById('outputSection');

    const progressInput = document.getElementById('progress');
    const nextStepsInput = document.getElementById('nextSteps');
    const blockersInput = document.getElementById('blockers');

    generateBtn.addEventListener('click', async () => {
        const progress = progressInput.value.trim();
        const nextSteps = nextStepsInput.value.trim();
        const blockers = blockersInput.value.trim();

        if (!progress || !nextSteps || !blockers) {
            alert('Please fill in all fields.');
            return;
        }

        try {
            const response = await fetch('/api/draft', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ progress, nextSteps, blockers })
            });

            if (!response.ok) throw new Error('Network response was not ok');

            const result = await response.json();

            // Populate all output fields
            renderOutput('slackOutput', result.slack);
            renderOutput('emailOutput', result.email);
            renderOutput('jiraOutput', result.jira);
            renderOutput('markdownOutput', result.markdown);
            renderOutput('plainOutput', result.plain);

            inputSection.classList.add('hidden');
            outputSection.classList.remove('hidden');
            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (error) {
            console.error('Error:', error);
            alert('Failed to generate drafts. Is the server running?');
        }
    });

    function renderOutput(elementId, content) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = content;
        }
    }

    resetBtn.addEventListener('click', () => {
        inputSection.classList.remove('hidden');
        outputSection.classList.add('hidden');
    });

    // Copy to clipboard logic
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const text = document.getElementById(targetId).textContent;

            navigator.clipboard.writeText(text).then(() => {
                const originalText = btn.textContent;
                btn.textContent = 'Copied!';
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 2000);
            });
        });
    });
});
