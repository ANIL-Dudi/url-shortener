const {nanoid, urlAlphabet} = require("nanoid");
const  URL = require("../models/url");

async function handleGenerateNewshortUrl(req,res){
    const body = req.body ;
    if(!body.url) return res.status(400).json({ error: "url is required "});

    const shortId = nanoid(8);
    await URL.create({
        shortId : shortId,
        redirectURL: body.url,
        visitHistory: [],
    });
    const allUrls = await URL.find({});

    return res.render("home",{
        id: shortId,
        urls: allUrls,
    });

}
async function handleGetAnalytics(req,res){
    const shortId =req.params.shortId;
    const result = await URL.findOne({shortId});

return res.json({ totalClicks : result.visitHistory.length, analytics: result.visitHistory,});

}
module.exports={handleGenerateNewshortUrl,handleGetAnalytics};

