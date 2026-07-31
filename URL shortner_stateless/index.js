require("dotenv").config();

const express = require("express");
const app = express();
const PORT = process.env.PORT || 8005;
const path = require("path");
const cookieParser = require("cookie-parser");
const URL = require("./models/url");
const {checkForAuthentication, restrictTo } = require("./middlewares/auth");
// ROUTES
const UrlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");


// Server side Rendering
app.set('view engine' , 'ejs');
app.set('views', path.resolve("./views"));

const { connectMongodb } = require("./connection");

connectMongodb(process.env.MONGOURL)
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.log("Mongo error", err));

// MIDDLEWARES
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(checkForAuthentication); // Authorization middleware


// app.get("/test", async (req, res) => {
//   const allURLs = await URL.find({});
//   return res.render("home", {
//     urls: allURLs,
//   });
  
//   // SERVER SIDE RENDERING EXAMPLE
//   /* res.end(`
//         <html> <head></head>  
//            <body> <ol>
//             ${allURLs
//               .map(url => 
//                 `<li>
//                   ${url.shortId} - ${url.redirectURL} - ${url.visitHistory.length}
//                 </li>`
//               )
//               .join("")}
//             </ol> </body> </html>
//         `); */

// });

app.use("/url", restrictTo(["NORMAL", "ADMIN"]), UrlRoute);
app.use("/user", userRoute);
app.use("/", staticRoute);

app.get("/:shortId", UrlRoute);

app.listen(PORT, () => console.log("Server Started"));