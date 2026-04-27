const userModel = require("../models/model.user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken") 

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request
 * @access Public
 */

async function registerUserController(req, res) {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
  return res.status(400).json({
    message: "Please provide username, email and password"
  })
}

const isUserAlreadyExists = await userModel.findOne({
  $or: [ { name: username }, { email } ]
})

if (isUserAlreadyExists) {
  return res.status(400).json({
    message: "Account already exists with this email addr"
  })
}

const hash = await bcrypt.hash(password, 10)  

const newUser = await userModel.create({
    name: username,
    email,
    password: hash
})

const token = jwt.sign({ _id: newUser._id}, process.env.JWT_SECRET, { expiresIn: "1d" })

res.cookie("token", token)

return res.status(201).json({
    message: "User registered successfully",
    user: newUser,
    token
})

}

/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body
    const user = await userModel.findOne({ email })
    if(!user){
        return res.status(400).json({
            message: "Invalid email or account does not exist"
        })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid password"
        })
    }
    const token = jwt.sign({ _id: user._id}, process.env.JWT_SECRET, { expiresIn: "1d" })
    res.cookie("token", token)
    return res.status(200).json({
        message: "User logged in successfully",
        user,
        token
    })
}


module.exports = {
    registerUserController,
    loginUserController
}
