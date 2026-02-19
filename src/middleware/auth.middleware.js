const userModel = require('../models/User.model');
const jwt = require('jsonwebtoken');

exports.authenticateUser = async (req, res, next) => {
    const token = req.cookies.token || req.header.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Authentication token is missing.', status: 'failed' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.userId);

        req.user = user;
        next();
    } 
    catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid authentication token.', status: 'failed' });
    }
}