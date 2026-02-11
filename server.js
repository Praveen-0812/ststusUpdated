const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API Endpoint for Full Stack functionality
app.post('/api/draft', (req, res) => {
    const { progress, nextSteps, blockers } = req.body;

    if (!progress || !nextSteps || !blockers) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    // 1. Slack / Discord
    const slackFormat = `*Daily Status Update*\n\n*Done:* \n${progress}\n\n*Next Steps:* \n${nextSteps}\n\n*Blockers:* \n${blockers}`;

    // 2. Email
    const emailFormat = `Daily Status Update\n\nDone:\n${progress}\n\nNext Steps:\n${nextSteps}\n\nBlockers:\n${blockers}`;

    // 3. Jira
    const jiraFormat = `h3. Daily Status Update\n\n*Done:*\n${progress}\n\n*Next Steps:*\n${nextSteps}\n\n*Blockers:*\n${blockers}`;

    // 4. Markdown
    const markdownFormat = `### Daily Status Update\n\n**Done:**\n${progress}\n\n**Next Steps:**\n${nextSteps}\n\n**Blockers:**\n${blockers}`;

    // 5. Plain Text
    const plainFormat = `DAILY STATUS UPDATE\n\nDONE:\n${progress}\n\nNEXT STEPS:\n${nextSteps}\n\nBLOCKERS:\n${blockers}`;

    res.json({
        slack: slackFormat,
        email: emailFormat,
        jira: jiraFormat,
        markdown: markdownFormat,
        plain: plainFormat
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
