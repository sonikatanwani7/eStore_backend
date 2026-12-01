const jwt = require('jsonwebtoken')
const authorizeUser = (req,res,next)=>{
    const bearerToken = req.headers?.authorization
    if(!bearerToken || !bearerToken.startsWith('Bearer')){
      return  res.status(401).send('User not authenticated ')
    }

    const token = bearerToken.split(' ')[1]

    try{
     const {id} = jwt.verify(token, process.env.JWT_SECRET) //this throws if the token is invalid, tampered with, or expired
    req.userId = id;
    next()
    }catch(err){
        console.error(err)
        res.status(401).send('user not authenticated')
    }
}

module.exports = authorizeUser