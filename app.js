import express from 'express';
import cookieParser from 'cookie-parser';
import { PORT } from './config/env.js'
import userRouter from './routes/user.routes.js';
import authRouter from './routes/auth.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './middlewares/error.middleware.js';
import arcjetMiddleware from './middlewares/arcjet.middleware.js';
import workflowRouter from './routes/workflow.routes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({options: { extended: false }}));
app.use(cookieParser());
app.use(arcjetMiddleware);


// api/auth
app.use('/api/v1/auth', authRouter);
// api/user
app.use('/api/v1/user', userRouter);
// api/subscription
app.use('/api/v1/subscriptions', subscriptionRouter);
app.use('/api/v1/workflows', workflowRouter);

app.use(errorMiddleware);


const body = 'Welcome to the subscription tracker API!';
/* const port = 3000; */
const hostname = async () => {
    console.log(`Server running on port http://localhost:${PORT}`);
    
    await connectToDatabase();
}
 
app.get('/', (req, res) => {
    res.send( body );
});

app.listen(PORT, hostname)