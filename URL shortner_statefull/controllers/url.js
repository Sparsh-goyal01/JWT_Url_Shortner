const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function generateshorturl(req, res) {
  const body = req.body;
  if (!body || !body.url) {
    return res.status(400).json({ error: "url is required" });
  }

  const shortID = nanoid(8);
  await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    visitHistory: [],
    createdBy: req.user._id,
  });
  return res.render("home", {
    id: shortID,
  });
}

async function getshortUrl(req, res) {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true },
  );
  if (!entry) {
    return res.status(404).json({
      error: "Short URL not found",
    });
  }
  res.redirect(entry.redirectURL);
}

async function handleAnalytics(req, res) {
  const shortId = req.params.shortId;
  const result = await URL.findOne({ shortId });
  return res.json({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  generateshorturl,
  getshortUrl,
  handleAnalytics,
};
