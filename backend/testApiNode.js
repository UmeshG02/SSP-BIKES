import http from 'http';

const get = (url) => {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ statusCode: res.statusCode, body: JSON.parse(data || '{}') });
        } catch (e) {
          resolve({ statusCode: res.statusCode, body: data });
        }
      });
    }).on('error', reject);
  });
};

const run = async () => {
  try {
    console.log('🚀 Querying backend API at http://localhost:5000/api/bikes/0f914a79-62f6-4ea6-9349-47e8fda1bfd0 ...');
    const res = await get('http://localhost:5000/api/bikes/0f914a79-62f6-4ea6-9349-47e8fda1bfd0');
    console.log('📊 HTTP Status Code:', res.statusCode);
    console.log('📦 HTTP Response Body:', res.body);
  } catch (err) {
    console.error('❌ API Request Error:', err.message);
  }
  process.exit(0);
};
run();
