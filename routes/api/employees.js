import express from 'express';
import path from 'path';
import {dirname} from 'path';
import {fileURLToPath} from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const router = express.Router();


const {default: dataEmployees} = await import('../../data/employees.json',{
    with:{
        type:"json"
    },
});

// import data from '../../data/employees.json' with {type:'json'};

router.route('/')
    .get((req,res) =>{
        res.json(dataEmployees);
    })
    .post((req,res)=>{
        res.json({
            "firstname": req.body.firstname,
            "lastname": req.body.lastname
        });
    })
    .put((req,res) =>{
        res.json({
            "firstname" : req.body.firstname,
            "lastname": req.body.lastname
        });
    })
    .delete((req,res)=>{
        res.json({"id": req.body.id})
    })

    router.route('/:id')
        .get((req,res) =>{
            res.json({"id": req.params.id});
        });
export {router};



