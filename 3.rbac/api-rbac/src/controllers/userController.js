import { StatusCodes } from 'http-status-codes';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { jwtProvider } from '../providers/jwtProvider.js';
import { config } from '../config/env.js';

const MOCK_DATA = {
    admin: {
        username: 'admin',
        password: 'admin123',
        role: 'admin'
    },
    user: {
        username: 'user',
        password: 'user123',
        role: 'user'
    }
}
const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        let userInfo;
        if (username === 'admin' && password === 'admin123') {
            userInfo = MOCK_DATA.admin;
        } else if (username === 'user' && password === 'user123') {
            userInfo = MOCK_DATA.user;
        } else {
            return res.status(StatusCodes.UNAUTHORIZED).json({
                message: 'Invalid credentials'
            });
        }

        const accessToken = await jwtProvider.generateToken(
            userInfo, 
            config.jwt.accessTokenSecretSignature, 
            config.jwt.accessTokenExpiresIn
        );

        const refreshToken = await jwtProvider.generateToken(
            userInfo, 
            config.jwt.refreshTokenSecretSignature, 
            config.jwt.refreshTokenExpiresIn
        );

        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

       return res.status(StatusCodes.OK).json({
           ...userInfo,
           accessToken,
           refreshToken
       });
    } catch (error) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: error.message
        });
    }
}

const refreshToken = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                message: 'Refresh token is required'
            });
        }
        const user = await jwtProvider.verifyToken(
            refreshToken, 
            config.jwt.refreshTokenSecretSignature
        );
        
        const accessToken = await jwtProvider.generateToken(
            user, 
            config.jwt.accessTokenSecretSignature, 
            config.jwt.accessTokenExpiresIn
        );

        const newRefreshToken = await jwtProvider.generateToken(
            user, 
            config.jwt.refreshTokenSecretSignature, 
            config.jwt.refreshTokenExpiresIn
        );

        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(StatusCodes.OK).json({
            message: 'Refresh token successful',
            user,
            accessToken,
            refreshToken: newRefreshToken
        });
    } catch (error) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: 'Internal server error'
        });
    }
}

const logout = async (req, res) => {
    try {
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
        return res.status(StatusCodes.OK).json({
            message: 'Logout successful'
        });
    } catch (error) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: 'Internal server error'
        });
    }
}

const getDashboard = async (req, res) => {
    try {
        // req.user is populated by isAuthorized middleware
        return res.status(StatusCodes.OK).json({
            ...req.user,
            message: 'Dashboard data fetched successfully'
        });
    } catch (error) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
            message: 'Internal server error'
        });
    }
}

export const userController = {
    login,
    refreshToken,
    logout,
    getDashboard
}