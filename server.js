const express =require('express');
const app = express();
const cors = require('cors');
app.use(cors());
const db = require('./utils/db-connection');
const loginRoute=require('./Routes/loginRoute');
const signupRoute=require('./Routes/signupRoute');
const messageRoute=require('./Routes/messageRoute');
require('./models/Users');
app.use(express.json());
app.use('/api',signupRoute);
app.use('/api',loginRoute);
app.use('/api',messageRoute);


db.sync({alter:true}).then(()=>{
    const port = 3000;
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`);
});

})
