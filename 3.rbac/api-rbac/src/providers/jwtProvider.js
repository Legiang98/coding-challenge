import jwt from 'jsonwebtoken';
import ms from 'ms';

const ACCESS_TOKEN_SECRET_SIGNATURE = process.env.ACCESS_TOKEN_SECRET_SIGNATURE;
const REFRESH_TOKEN_SECRET_SIGNATURE = process.env.REFRESH_TOKEN_SECRET_SIGNATURE;
const ACCESS_TOKEN_EXPIRES_IN = process.env.ACCESS_TOKEN_EXPIRES_IN;
const REFRESH_TOKEN_EXPIRES_IN = process.env.REFRESH_TOKEN_EXPIRES_IN;

const generateToken = async (userInfo, secretSignature, tokenLife) => {
    try {
        return jwt.sign(userInfo, secretSignature, { expiresIn: tokenLife });
    } catch (error) {
        throw new Error(error);
    }
};

const verifyToken = async (token, secretSignature) => {
    try {
        return jwt.verify(token, secretSignature);
    } catch (error) {
        throw new Error(error);
    }
};

export const jwtProvider = {
    generateToken,
    verifyToken
};