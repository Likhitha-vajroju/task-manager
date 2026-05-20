const jwt = require("jsonwebtoken");

module.exports = function(req, res, next) {

    const token = req.header("Authorization");

    if(!token) {

        return res.status(401).json({
            message:"No Token"
        });
    }

    try {

        const verified = jwt.verify(token, "SECRETKEY");

        req.user = verified;

        next();

    } catch(error) {

        res.status(400).json({
            message:"Invalid Token"
        });
    }
}