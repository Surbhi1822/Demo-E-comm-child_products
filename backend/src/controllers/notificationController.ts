import { Request, Response } from 'express';
import { PushSubscription } from '../models/PushSubscription';
import webpush from 'web-push';

export async function subscribePush(req: any, res: Response) {
  const { subscription } = req.body;
  if (!subscription) return res.status(400).json({ message: 'No subscription' });

  if (!req.user) return res.status(401).json({ message: 'Auth required' });

  await PushSubscription.findOneAndUpdate(
    { user: req.user._id },
    { subscription },
    { upsert: true, new: true }
  );

  return res.status(201).json({ message: 'Subscription saved' });
}

export async function testPush(req: any, res: Response) {
  if (!req.user) return res.status(401).json({ message: 'Auth required' });

  const pushEntry = await PushSubscription.findOne({ user: req.user._id });
  if (!pushEntry) return res.status(404).json({ message: 'No subscription found' });

  try {
    await webpush.sendNotification(
      pushEntry.subscription,
      JSON.stringify({
        title: 'BabyBliss',
        body: 'This is a test push notification 🎉',
        url: '/'
      })
    );
    return res.json({ message: 'Notification sent' });
  } catch (err: any) {
    console.error('Push send error', err);
    return res.status(500).json({ message: 'Push error', details: err.message });
  }
}
