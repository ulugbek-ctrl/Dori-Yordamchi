const express = require('express');
const router = express.Router();

const medicines = [
  { id: 1, name: 'Paracetamol', category: 'Og\'riq qoldiruvchi', dose: '500-1000mg', frequency: '4-6 soatda bir', warning: 'Kuniga 4g dan oshirmang' },
  { id: 2, name: 'Amoksitsillin', category: 'Antibiotik', dose: '500mg', frequency: '8 soatda bir', warning: 'Kursni to\'liq tugatish kerak' },
  { id: 3, name: 'Ibuprofen', category: 'Yallig\'lanishga qarshi', dose: '200-400mg', frequency: '6-8 soatda bir', warning: 'Ovqat bilan iching' },
  { id: 4, name: 'No-spa', category: 'Spazmolitik', dose: '40-80mg', frequency: '3 marta kuniga', warning: 'Haydovchilar ehtiyot bo\'lsin' },
  { id: 5, name: 'Omeprazol', category: 'Oshqozon', dose: '20mg', frequency: 'Ovqatdan 30 min oldin', warning: 'Uzoq muddat ishlatmang' },
  { id: 6, name: 'D3 Vitamin', category: 'Vitamin', dose: '1000-2000 IU', frequency: 'Kuniga bir marta', warning: 'Yog\' bilan birga iching' },
];

router.get('/', (req, res) => {
  const { search } = req.query;
  if (search) {
    const filtered = medicines.filter(m =>
      m.name.toLowerCase().includes(search.toLowerCase())
    );
    return res.json(filtered);
  }
  res.json(medicines);
});

router.get('/:id', (req, res) => {
  const med = medicines.find(m => m.id === parseInt(req.params.id));
  if (!med) return res.status(404).json({ error: 'Dori topilmadi' });
  res.json(med);
});

router.get('/search/:name', (req, res) => {
  const name = req.params.name.toLowerCase();
  const results = medicines.filter(m => m.name.toLowerCase().includes(name));
  res.json(results);
});

module.exports = router;
