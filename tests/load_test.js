import http from 'k6/http';
import { sleep, check } from 'k6';

// 1. GENTLE CONFIGURATION (To avoid being blocked by the test server)
export const options = {
  stages: [
    { duration: '5s', target: 10 },  // Ramp up to 10 users
    { duration: '10s', target: 10 }, // Stay at 10 users
    { duration: '5s', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // 95% of requests should be under 1s
    http_req_failed: ['rate<0.05'],   // Allow up to 5% failure for public servers
  },
};

export default function () {
  // --- STEP 1: View Dashboard ---
  const dashboardRes = http.get('https://test.k6.io/');
  check(dashboardRes, {
    '1. Dashboard loaded (200)': (r) => r.status === 200,
  });

  // --- STEP 2: Simulate Sending Money ---
  const url = 'https://httpbin.test.k6.io/post';
  const payload = JSON.stringify({
    sender: 'User_123',
    receiver: 'User_456',
    amount: 100,
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  const transferRes = http.post(url, payload, params);

  // --- STEP 3: DEFENSIVE CHECKS ---
  // We only parse the JSON if the server actually sent us a 200 OK
  let isJson = false;
  if (transferRes.status === 200) {
    try {
      const body = JSON.parse(transferRes.body);
      isJson = body.json.amount === 100;
    } catch (e) {
      isJson = false;
    }
  }

  check(transferRes, {
    '2. Transfer status is 200': (r) => r.status === 200,
    '3. Correct amount received': () => isJson,
  });

  sleep(1);
}