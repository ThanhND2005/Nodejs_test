const express = require('express');
const {creatUser, handleLogin} = require('../controllers/userController')
const routerAPI = express.Router();

// const { getUsersAPI, postCreateUserAPI,
//     putUpdateUserAPI, deleteUserAPI

// } = require('../controllers/apiController')


// routerAPI.get('/users', getUsersAPI);
// routerAPI.post('/users', postCreateUserAPI);
// routerAPI.put('/users', putUpdateUserAPI);
// routerAPI.delete('/users', deleteUserAPI);
routerAPI.get('/', (req,res)=>{
    return res.status(200).json("hello world");
})
routerAPI.post('/register',creatUser);
routerAPI.post('/login',handleLogin);

module.exports = routerAPI; //export default