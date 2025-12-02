import api from './axios';

export async function subscribePush(subscription: any) {
  await api.post('/notifications/subscribe', { subscription });
}

export async function testPush() {
  await api.post('/notifications/test');
}
