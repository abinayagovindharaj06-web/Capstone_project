require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const loginRoutes = require('./routes/loginRoutes');
const sessionRoutes = require("./routes/sessionRoutes");
const cors = require('cors');

const app = express();
app.use(cors({origin: 'http://localhost:5173'})); // Allow requests from localhost:5173
app.use(express.json());
app.use('/api/auth', loginRoutes);
app.use("/api/sessions", sessionRoutes);
const PORT = process.env.PORT ;


const startServer = async () => {
    await connectDB();
    console.log(process.env.JWT_SECRET);
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
};
startServer();
