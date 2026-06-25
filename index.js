import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.post('/api/itinerary', (req, res) => {
  const { destination, duration, budget, vibe } = req.body;

  if (!destination) {
    return res.status(400).json({ error: 'Destination is required.' });
  }

  const itinerary = `Your ${duration}-day ${vibe.toLowerCase()} getaway to ${destination} is crafted for ${budget.toLowerCase()}. Day 1 starts with a city orientation and local cuisine, followed by active exploration and relaxation built in for the rest of the trip.`;

  return res.json({ itinerary });
});

app.listen(port, () => {
  console.log(`Wanderlust AI backend listening at http://localhost:${port}`);
});