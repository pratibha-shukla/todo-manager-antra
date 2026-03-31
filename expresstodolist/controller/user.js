const userService = require("../services/userService");

const signup = (req, res) => {
    try {
        const { email, password } = req.body;
        const user = userService.createUser(email, password);
        res.status(201).json({ message: "user created successfully", user });
    } catch (error) {
        // This catches "User already exists" from your service
        res.status(400).json({ message: error.message });
    }
};

const login = (req, res) => {
    try {
        const { email, password } = req.body;
        const { accessToken, refreshToken } = userService.verifyUser(email, password);

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false, // Set to true if using HTTPS in production
            sameSite: "strict",
        });

        res.status(200).json({ message: "login successful", accessToken });
    } catch (error) {
        // This catches "Invalid email or password" from your service
        res.status(401).json({ message: error.message });
    }
};


const refresh= (req,res) => {
    const refreshToken = req.cookies.refreshToken;

    if(!refreshToken){
        return res.status(401).json({message: "refresh token not found"});
    }
    const {accessToken} = userService.refreshToken(refreshToken);
    res.status(200).json({message: "newAccessToken refreshed successfully", accessToken});

};
module.exports = { signup, login, refresh };