// ads-dashboard/backend/index.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const campaigns = [
  { id: 1, name: "Brand Awareness", clicks: 1200, impressions: 20000, cost: 350.5, ctr: 0.06 },
  { id: 2, name: "Product Launch", clicks: 800, impressions: 15000, cost: 220.0, ctr: 0.053 },
  { id: 3, name: "Holiday Sale", clicks: 2100, impressions: 45000, cost: 980.0, ctr: 0.046 }
];

app.get('/api/campaigns', (req, res) => {
  res.json(campaigns);
});

app.get('/api/campaigns/:id', (req, res) => {
  const c = campaigns.find(x => x.id == req.params.id);
  if (!c) return res.status(404).send({ error: 'Not found' });
  res.json(c);
});

app.listen(process.env.PORT || 5000, () => {
  console.log('Mock API running on port', process.env.PORT || 5000);
});
