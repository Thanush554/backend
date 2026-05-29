import 'dotenv/config';
import express from 'express';
import expenseRoutes from './routes/expenseRoutes.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/expenses', expenseRoutes);

app.get('/', (req, res) => res.send('Expenses backend running'));

app.listen(port, () => console.log(`Server listening on port ${port}`));
