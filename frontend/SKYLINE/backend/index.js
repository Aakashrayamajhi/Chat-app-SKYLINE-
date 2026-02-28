import app from './src/app.js';
import dbconnection from './src/model/connection.js';

const PORT = 3000;


dbconnection();


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});