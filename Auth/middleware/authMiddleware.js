const jwt = require('jsonwebtoken')

async function authmiddleware(req, res, next) {

    const authHeader = req.headers["authorization"];

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        req.status(404).json({ message: "Acess denied!!" })
    }

    try {

        const verifiedToken = jwt.verify(token, process.env.screatekey);

        req.userInfo = verifiedToken;
        next()

    } catch (e) {
        res.status(500).json({ message: e })
    }

}

async function roleMidlleware(req, res, next) {

    if (req.userInfo.role != "admin") {
        res.status(401).json({ message: "Forbiden, this is Admin panel you cant go inside MR/Mrs" })
    }

    next();
}


module.exports = { authmiddleware, roleMidlleware };