import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
    let token;

    // Check if the request has an authorization header starting with "Bearer"
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract the token from the header (Format: "Bearer eyJhbG...")
            token = req.headers.authorization.split(' ')[1];

            // Verify the token using your secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach the decoded user ID to the request object so the next function can use it
            req.user = decoded; 

            next(); // The token is valid, let them through!
        } catch (error) {
            console.error('Token Verification Failed:', error.message);
            res.status(401).json({ error: 'Not authorized, token failed or expired' });
        }
    }

    if (!token) {
        res.status(401).json({ error: 'Not authorized, no token provided' });
    }
};