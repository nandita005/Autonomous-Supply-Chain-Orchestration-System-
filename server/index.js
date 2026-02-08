const express = require('express');
const cors = require('cors');
const data = require('./data');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// In-memory state
let isDisrupted = false;

// API Endpoints

// Get all agents
app.get('/api/agents', (req, res) => {
    res.json(data.agents);
});

// Get graph nodes
app.get('/api/nodes', (req, res) => {
    res.json(data.graphNodes);
});

// Get graph edges based on disruption status
app.get('/api/edges', (req, res) => {
    res.json({
        edges: data.graphEdges,
        path: isDisrupted ? data.disruptedPath : data.normalPath
    });
});

// Get timeline messages
app.get('/api/timeline', (req, res) => {
    const messages = data.timelineMessages.filter(msg =>
        isDisrupted ? true : msg.phase === 'normal'
    );
    res.json(messages);
});

// Get metrics
app.get('/api/metrics', (req, res) => {
    res.json(isDisrupted ? data.disruptedMetrics : data.normalMetrics);
});

// Get explanation
app.get('/api/explanation', (req, res) => {
    res.json(isDisrupted ? data.disruptedExplanation : data.normalExplanation);
});

// Get status
app.get('/api/status', (req, res) => {
    res.json({ disrupted: isDisrupted });
});

// Toggle status
app.post('/api/status', (req, res) => {
    const { disrupted } = req.body;
    if (typeof disrupted === 'boolean') {
        isDisrupted = disrupted;
    }
    res.json({ disrupted: isDisrupted });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
