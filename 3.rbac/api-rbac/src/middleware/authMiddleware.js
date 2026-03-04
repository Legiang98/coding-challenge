// Author: giangledev: 
import { StatusCodes } from 'http-status-codes'
import jwt from 'jsonwebtoken'
import { config } from '../config/env.js'

const isAuthorized = (req, res, next) => {
    try {
        const accessToken = req.cookies.accessToken
        if (!accessToken) {
            return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Access Token is not found!' })
        }
        const decodedAccessToken = jwt.verify(accessToken, config.jwt.accessTokenSecretSignature)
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

const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user.role.includes(role)) {
      return res.status(StatusCodes.FORBIDDEN).json({ message: 'You are not authorized!' })
    }
    next()
  }
}

export const authMiddleware = {
    isAuthorized,
    requireRole
}

