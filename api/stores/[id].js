const storeData = require('../../store.json');

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { id } = req.query;
    const projectStoreId = parseInt(id);
    
    const store = storeData.find(s => s.projectStoreId === projectStoreId);
    
    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }
    
    setTimeout(() => {
      res.status(200).json(store);
    }, 1000);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
