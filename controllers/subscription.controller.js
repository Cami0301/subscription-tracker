import { SERVER_URL } from "../config/env.js";
import { workflowClient } from "../config/uptash.js";
import Subscription from "../models/subscription.model.js"

export const createSubscription = async (req, res, next) => {
    try {
        const subscription = await Subscription.create({
            ...req.body,
            user: req.user._id
        });

        const { workflowRunId } = await workflowClient.trigger({
            url: `${SERVER_URL}/api/v1/workflow/subscription/reminder`,
            body: {
                subscriptionId: subscription._id,
            },
            header: {
                'content-type': 'application/json',
            },
            retries: 0,
        })

        res.status(201).json({ success: true, data: { subscription, workflowRunId } })
    } catch (error) {
        next(error)
    }
};

export const getUserSubscriptions = async (req, res, next) => {
    try {
        if(req.user.id != req.params.id){
            const error = new Error('Your are not the owner of this account');
            error.status = 401;
            throw error;
        }

        const subcriptions = await Subscription.find({ user: req.params.id });

        res.status(200).json({ success: true, data: subcriptions })
    } catch (error) {
        next(error)
    }
} 