import express from 'express'
import productRoute from './routes/productRoute.js'
import connectDB from './database/db.js'
import cors from 'cors'

const app = express()

app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use('/product', productRoute)



app.listen(8000 , ()=>{
    connectDB()
    console.log('Server is listening')
})