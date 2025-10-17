const storeData = require('../../store.json');

export default function handler(req, res) {
  if (req.method === 'GET') {
    setTimeout(() => {
      res.status(200).json(storeData);
    }, 1000);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
