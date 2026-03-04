import { Router } from "express";
import authoriz from "../middlewaress/auth.middleware.js";
import {createSubscription, getUserSubscription} from "../controllers/subscription.controller.js";
const subscriptionRouts = new Router();
subscriptionRouts.get('/',(req,res) => res.send({title: 'GET all subscriptions'}));

subscriptionRouts.get('/:id',(req,res) => res.send({title: 'GET  subscriptions details'}));

subscriptionRouts.post ('/',authoriz,createSubscription);

subscriptionRouts.put('/:id',(req,res) => res.send({title: 'UPDATE subscriptions'}));

subscriptionRouts.delete('/:id',(req,res) => res.send({title: 'DELETE subscriptions'}));

subscriptionRouts.get('/user/:id',authoriz, getUserSubscription);

subscriptionRouts.put('/:id/cancel',(req,res) => res.send({title: 'CANCEL subscriptions'}));

subscriptionRouts.get('/upcoming-renewals',(req,res) => res.send({title: 'GET upcoming renewals'}));

export default subscriptionRouts;