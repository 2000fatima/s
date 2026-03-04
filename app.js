import express from 'express';
import cookieParser from 'cookie-parser';
import {PORT} from "./config/env.js";

import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/.auth.routes.js";
import subscriptionRouts from "./routes/subscription.routs.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middlewaress/error.middleware.js";
import arcjetMiddleware from "./middlewaress/arcjet.middleware.js";
import workflowRoute from "./routes/workflow.routes.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(arcjetMiddleware)
app.use('/api/vi/auth',authRoutes);
app.use('/api/vi/users',userRoutes);
app.use('/api/vi/subscription',subscriptionRouts);
app.use('/api/vi/workflows',workflowRoute);


app.use(errorMiddleware);
app.get('/',(req,res)=>{
    res.send("Welcome to the Subsscription Tracker API")
})


app.listen(PORT,async () => {
    console.log(`Subscription Tracker API is running on http://localhost:${PORT}`);
    await connectToDatabase()
});
export default app;