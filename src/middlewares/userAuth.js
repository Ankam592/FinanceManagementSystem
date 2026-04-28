import express from 'express';
import url from 'url';
import jwt from 'jsonwebtoken';

const app = express();

export const Auth = async (req, res, next) => {
    const myurl = url.parse(req.url);
      console.log(req.cookies)
    const token = req.cookies.token;
  
    if (!token) {
        console.log("Token not available!");
        if (myurl.path == "/signup" || myurl.path == "/login") {
            console.log("SignUp page will be opended!")
            //res.status(200).send("Will be directed normally to SignUp Page!");
            next();
        }
        else {
            console.log("will be redirected to login Page!");
           // res.status(401).send("Redirected to login page!");
            res.redirect('/login');
        }

    }
    else {
        const tkn = jwt.verify(token, "manojankam@0405");
        console.log(tkn);
        if (tkn == "Manoj") {
            if (myurl.path == '/login' || myurl.path == '/signup') {
                console.log("As User is already Loggedin will be redirected to Home Page!");
                res.status(302).send("As User is already Loggedin will be redirected to Home Page!");
            }
            else
            {
                 console.log(`As User is already loggedin - so rendered successfully,  welcome to ${req.path} page`);
                 next();
            }
           
        }
    }
}