import { Member } from "../models/member.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const HomePage = async (req, res) => {
    console.log("welcome to homepage!")
    let arr = []
    const data = await Member.find({});
    console.log(data)
    if (data) {
        data.map((user) => {
            console.log(user.firstname)
            arr.push(user.firstname)
        })
    }
    res.json({ "data": arr })

}

export const SignUpPage = async (req, res) => {
    console.log(req.body)
    const { firstname,
        lastname,
        email,
        password,
        phonenumber,
        hno,
        area,
        village,
        district,
        aadharnumber,
        pannumber
    } = req.body;


    const member = await Member.insertOne(
        {

            firstname, lastname, email, password: await bcrypt.hash(password, 10), phonenumber, hno, area, village, district, aadharnumber, pannumber
        })
    if (member) {
        res.status(200).json({ "message": "Member signedUp successfully!" });
    }
    else {
        res.status(501).json({ "message": "Something went wrong at server side!" })
    }
}


export const LoginPage = async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password)
    if (email && password) {
        const registered = await Member.findOne({ email: email });
        console.log(registered)
        if (registered) {
            console.log(password, registered.password)
            const checkpswd = await bcrypt.compare(password, registered.password);
            console.log(checkpswd)
            if (checkpswd) {
                const token = await jwt.sign("Manoj", "manojankam@0405");
                if (token) {
                    res.cookie("token", token,
                        {
                            httpOnly: true,
                            secure: true
                        })
                    res.status(200).json({ "message": "User loggedin successfully" })
                }
                else {
                    res.status(500).send("something went wrong from server side!")
                }
            }
            else {
                res.status(404).send("please enter correct password!")
            }
        }
        else {
            res.status(404).send("please register first!");
        }
    }
    else {
        res.send("please enter email and password!");

    }

}

export const LogoutPage = (req, res) => {
    res.clearCookie("token");
    console.log("loggedout")
    res.send("loggedout")
}


export const Insertfield = async (req, res) => {
    const em = req.params.email;
    const chittinumber = req.body.chittinumber;
    console.log(name,chittinumber);
    const updata = await Member.updateOne(
        { email: em },
        {
            $set: { chittinumber: chittinumber }
        }
    )
    console.log(updata)
    if (updata) {
        res.send("updated successfully")
    }

}


export const getAllEmails = async (req,res)=>
{
    const emails = await Member.find({});
    let emails_arr = []
     emails.map((field)=>
    {
         emails_arr.push(field.email)
    })
    res.json({email:emails_arr})
}