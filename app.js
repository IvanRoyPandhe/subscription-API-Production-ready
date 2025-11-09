import express from "express";
import cookieParser from "cookie-parser";

import { PORT } from "./config/env.js";
import connectToDatabase from "./database/mongodb.js";

import userRouter from "./route/user.routes.js";
import authRouter from "./route/auth.routes.js";
import subscriptionRouter from "./route/subscription.routes.js";

import errorMiddleware from "./middleware/error.middleware.js";


const app = express();

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())

app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions', subscriptionRouter)

app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.send('welcome To the subscription tracker API')
});

app.listen(PORT, async () =>{
    console.log(`Server up and running on port ${PORT}`);
    await connectToDatabase()
})

export default app;