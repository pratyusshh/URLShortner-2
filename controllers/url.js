// controllers/url.js
const { nanoid } = require('nanoid')
const { URL } = require('../models/url')

// Create short URL
async function handleGenerateNewShortUrl(req, res) {
    const body = req.body
    if (!body.url) {
        return res.status(400).json({ error: "URL is required" })
    }

    const shortIdGeneratedByNano = nanoid(8)

    await URL.create({
        shortId: shortIdGeneratedByNano,
        redirectUrl: body.url,
        visitHistory: []
    })

    return res.json({ id: shortIdGeneratedByNano })
}

// Redirect short URL
async function handleRedirectUrl(req, res) {
    const shortId = req.params.shortId;

    const entry = await URL.findOne({ shortId });
    if (!entry) {
        return res.status(404).json({ error: "URL not found" });
    }

    entry.visitHistory.push({ timestamp: Date.now() });
    await entry.save();

    return res.redirect(entry.redirectUrl);
}

module.exports = {
    handleGenerateNewShortUrl,
    handleRedirectUrl
}

// Brackets {} → you exported an object → must match property names
// No brackets → you exported a single value → free to name anything on import








//Yes, all CRUD operations are asynchronous → always use async/await or handle with .then().catch().