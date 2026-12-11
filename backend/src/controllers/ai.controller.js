const aiServices = require("../services/ai.service")


module.exports.getReview = async(req, res) => {

    const code = req.body.code;

    if (!code) {
        return res.status(400).json({ error: "Code is required in request body" });
    }

    const response = await aiServices(code);

    res.send(response);
}