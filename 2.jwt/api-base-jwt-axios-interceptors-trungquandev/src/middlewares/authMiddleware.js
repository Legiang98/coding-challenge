// Author: TrungQuanDev: https://youtube.com/@trungquandev
import { StatusCodes } from 'http-status-codes'
import jwt from 'jsonwebtoken'
import { secret } from '~/constants/secret'

const isAuthorized = (req, res, next) => {
    try {
        const accessToken = req.cookies.accessToken
        if (!accessToken) {
            return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Access Token is not found!' })
        }
        const decodedAccessToken = jwt.verify(accessToken, secret.ACCESS_TOKEN_SECRET_SIGNATURE)
        req.user = decodedAccessToken
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            console.log("Token has expired!")
            return res.status(StatusCodes.UNAUTHORIZED).json({ 
                message: 'Token has expired!',
                expiredAt: error.expiredAt
            })
        } else if (error.name === 'JsonWebTokenError') {
            console.log("Invalid token!")
            return res.status(StatusCodes.UNAUTHORIZED).json({ 
                message: 'Invalid token!' 
            })
        } else {
            console.log("You are not authenticated!")
            return res.status(StatusCodes.UNAUTHORIZED).json({ 
                message: 'You are not authenticated!' 
            })
        }
    }
}

export const authMiddleware = {
    isAuthorized
}
