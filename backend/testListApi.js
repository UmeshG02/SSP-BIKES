import http from 'http';

const get = (url) => {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          resolve({ statusCode: res.statusCode, body: JSON.parse(data || '[]') });
        } catch (e) {
          resolve({ statusCode: res.statusCode, body: data });
        }
      });
    }).on('error', reject);
  });
};

const run = async () => {
  try {
    console.log('🚀 Querying list API at http://localhost:5000/api/bikes ...');
    const res = await get('http://localhost:5000/api/bikes');
    console.log('📊 Status Code:', res.statusCode);
    if (Array.isArray(res.body)) {
      res.body.forEach(b => {
        console.log(`- ${b.name}: _id="${b._id}"`);
      });
    } else {
      console.log('Response body:', res.body);
    }
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
  process.exit(0);
};
run();
