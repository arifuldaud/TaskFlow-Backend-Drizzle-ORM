import express from 'express';

const app = express()
 const message ='Hello Express'

 app.get('/',(req,res) =>{
   res.json({message:'Hello',time: new Date()});
 });
 console.log('ready');
