import React, { useState } from 'react';
import { subscribePush, testPush } from '../services/notificationService';

async function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

const NotificationDemoButton: React.FC = () => {
  const [status, setStatus] = useState('');
  const handleNotify = async () => {
    setStatus('Requesting permission...');
    if (!('serviceWorker' in navigator && 'PushManager' in window)) {
      setStatus('Push not supported.');
      return;
    }
    let reg = await navigator.serviceWorker.getRegistration();
    if (!reg) reg = await navigator.serviceWorker.register('/service-worker.ts');
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return setStatus('Permission denied.');
    const vkey = import.meta.env.VITE_VAPID_PUBLIC;
    if (!vkey) return setStatus('No VAPID key!');
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: await urlBase64ToUint8Array(vkey),
    });
    await subscribePush(sub);
    await testPush();
    setStatus('Push Sent! Check notifications.');
  };
  return (
    <button className="notify-demo-btn" onClick={handleNotify} style={{margin:'2em auto',display:'block'}}>
      Try Push Notification
      {status && <span className="notify-status"> {status}</span>}
    </button>
  );
};
export default NotificationDemoButton;
