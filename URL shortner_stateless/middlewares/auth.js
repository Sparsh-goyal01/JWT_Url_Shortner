const { getuser } = require("../Serviecs/auth");

// Authorization logic
function checkForAuthentication(req, res, next){
    const tokenCookie = req.cookies?.token;
    req.user = null;
    if(!tokenCookie){
        return next();
    }

    const token = tokenCookie;
    const user = getuser(token);
    req.user = user;
    return next();
}

function restrictTo(roles){
    return function (req, res, next){
        if(!req.user) return res.redirect("/login");

        if(!roles.includes(req.user.role)) return res.end("UnAuthorized");

        return next();
    };
}

// AUTHENTICATION LOGIC
/*
async function restrictToLoginUserOnly(req, res, next) {
    const userUid = req.headers["Authorization"];
    
    // const userUid = req.cookies?.uid;

    if(!userUid) return res.redirect("/login");
    const token = userUid.split("Beared ")[1];
    const user = getuser(token);
    if(!user) return res.redirect("/login");

    req.user = user;
    next();
    
}

async function CheckAuth(req, res, next) {
    console.log(req.headers);
    const userUid = req.headers["authorization"];
    // const userUid = req.cookies?.uid;

    const user = getuser(userUid);

    req.user = user;
    next();
    
}
*/

module.exports = {
    // restrictToLoginUserOnly, CheckAuth,
    checkForAuthentication, restrictTo
};