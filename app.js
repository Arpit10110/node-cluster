import express from 'express';


const app = express();

app.use(express.json());
   
    app.get("/",async(req,res)=>{
        let sum = 0;
        for(let i=0;i<100000;i++){
            sum  = sum + i;    
        }

        res.json({
            message:`sum is ${sum}`,
            pid:process.pid
        })
    })

    app.listen(5000,()=>{
        console.log(`${process.pid} Server is running on port 5000`); 
    })