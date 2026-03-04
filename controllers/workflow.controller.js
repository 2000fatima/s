import dayjs from "dayjs";
import { createRequire } from 'module'
import Subscription from "../models/subscription.model.js";
import {sendReminderEmail} from "../utils/send.email.js";
const require = createRequire(import.meta.url);

const { serve } = require('@upstash/workflow/express');

const REMINDERS = [7, 3, 2, 1];
export const sendReminder = serve(async (context)=> {
  const { subscriptionId } = context.requestPayload;
  const subscription = await fetchSubscription(context, subscriptionId);

  if(!subscription || subscription.status!== 'active') return;
  const renewalData = dayjs(subscription.renewalDate);

  if(renewalData.isBefore(dayjs())) {
      console.log(`Renewal data has passed for subscription ${subscription}.Stopping workflow.`);
      return;
  }
  for (const daysBefore of REMINDERS){
      const reminderDate = renewalData.subtract(daysBefore, 'day');
      if(reminderDate.isAfter(dayjs())) {
          await sleepUntilReminder(context, `Reminder ${daysBefore} days before`, reminderDate);
      }
      if(dayjs().isSame(reminderDate,'day')){
      await triggerReminder(context, `${daysBefore} days before reminder`, subscription );
  }}
});

const fetchSubscription = async (context, subscriptionId) => {
    return await context.run('get subscription',async ()=> {
        return Subscription.findById(subscriptionId).populate('user','name email');

    })
}
const sleepUntilReminder = async (context, label, data)=>{
    console.log(`Sleeping until ${label } reminder ${data}`);
    await context.sleepUntil(label, data.toDate());
}

const triggerReminder = async (context, label, subscription)=>{
    return await context.run(label, async () => {
        console.log(`Triggering  ${label} reminder`);
        await sendReminderEmail({
            to: subscription.user.email,
            type: label,
            subscription,
        })
    })
}