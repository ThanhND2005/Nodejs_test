const User = require("../models/user");
const bcrypt = require('bcrypt');
const saltRounds =10;
const jwt = require('jsonwebtoken')
require('dotenv').config();
const createUserService = async (name,email,password) => {
    try {
        const hashPassword = await bcrypt.hash(password,saltRounds);
        let result = await User.create({
            name : name,
            email : email,
            password : hashPassword,
            role : "hoidanit"
        })
        return result;

    } catch (error) {
        console.log(error);
        return null;
    }
}
const loginService = async (email,password) => {
    try {
        const user = await User.findOne({email:email});
        if (user)
        {
            const isMatchPassword = await bcrypt.compare(password,user.password);
            if(!isMatchPassword) 
            {
                return {
                    EC:2,
                    EM:"email khong hop le",
                }
            }
            else
            {
                const payload = {
                    email : user.email,
                    name : user.name,
                }
                const access_token =  jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRE})
                return {
                    access_token,
                    user : {
                        name : user.name,
                        email : user.email
                    }
                };
            }
        }
        else{
            return {
                EC :1,
                EM : "Email/Password khong hop le",
            }
        }
       
      

    } catch (error) {
        console.log(error);
        return null;
    }
}





module.exports = {
    createUserService,loginService
}