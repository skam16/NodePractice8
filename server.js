import {dirname} from 'path';
import path from 'path';
import {logger} from './middleware/logEvents.js';
import {fileURLToPath} from 'url';
import express from 'express';
import cors from 'cors';
import errorHandler from './middleware/errorHandler.js'
import {router as routerSub} from './routes/subdir.js';
import {router as routerRoot} from './routes/root.js';
import {router as routerApiEmployees} from './routes/api/employees.js';
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PORT = process.env.PORT || 3500;

//custom middleware logger
app.use(logger);


//whitelist
const whitelist = ['http://127.0.0.1:5500','http://localhost:3500']
const corsOptions = {
    origin: (origin, callback) => {
        if (whitelist.indexOf(origin)!==-1 || !origin){
            callback(null, true);
        } else{
            callback(new Error('Not Allowed by CORS'));
        }

    },
    optionsSuccessStatus: 200
}
//apply cors cross origin resource sharing
app.use(cors(corsOptions));

//built in middleware
// urlencoded data i.e form data
//'content-type: application/x-www-form-urlencoded'
app.use(express.urlencoded({extended: false}));

// built in middleware for JSON
app.use(express.json());

// serve static files apply styles
app.use(express.static(path.join(__dirname,'/public')));
app.use('/subdir',express.static(path.join(__dirname,'/public')));


app.use('/',routerRoot);
app.use('/subdir',routerSub);
app.use('/employees',routerApiEmployees);



app.all('*splat',(req,res)=>{
    res.status(404);
    if(req.accepts('html')){
         res.sendFile(path.join(__dirname,'views','404.html'));
    } else if (req.accepts('.json')){
        res.join({error: "404 Not Found"});
    } else{
        res.type('txt').send("404 Not Found");
    }

});

app.use(errorHandler);

app.listen(PORT,()=> console.log(`Server running on port ${PORT}`));