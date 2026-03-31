const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto"); // <--- ADD THIS: Missing import for randomUUID
const { users } = require("../models");

const JWT_SECRET = "JWT_SECRET";
const REFRESH_TOKEN_SECRET = "REFRESH_TOKEN_SECRET";

const createUser = (email, password) => {
    // Corrected typo: hashedPassword
    const hashedPassword = bcrypt.hashSync(password, 10);

    const userExisted = users.some((user) => user.email === email);

    if (userExisted) {
        throw new Error("User already exists");
    }

    const newUser = {
        id: crypto.randomUUID(),
        email,
        password: hashedPassword,
    };

    users.push(newUser);
    return newUser; 
};

const verifyUser = (email, password) => {
     console.log("Existing Users:", users); 
    const user = users.find((u) => u.email === email);

    if (!user || !bcrypt.compareSync(password, user.password)) {
        throw new Error("Invalid email or password");
    }

    // Use a clean payload (no password)
    const payload = { id: user.id, email: user.email };
    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

    return { accessToken, refreshToken };
};

const refreshToken = (token) => {
    try {
        // The token contains { id, email } based on verifyUser above
        const payload = jwt.verify(token, REFRESH_TOKEN_SECRET);
        
        // Generate new access token with the same payload
        const newAccessToken = jwt.sign(
            { id: payload.id, email: payload.email }, 
            JWT_SECRET, 
            { expiresIn: "30m" }
        );

        return newAccessToken;
    } catch (err) {
        throw new Error("Invalid refresh token");
    }
};

module.exports = {
    JWT_SECRET, 
    REFRESH_TOKEN_SECRET, 
    createUser, 
    verifyUser, 
    refreshToken 
};
