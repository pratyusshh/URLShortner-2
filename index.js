const {connectToMongoDb} = require('./connect')
connectToMongoDb('mongodb://127.0.0.1:27017/urlshor')
.then(()=>console.log("Mongodb connected"))
.catch(()=>console.log('something went wrong'))

const express = require('express')
const urlRoute = require('./routes/url')
const redirectRoute = require('./routes/redirect') // ✅ NEW

const app = express()
const PORT = 1000

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// For generating short URLs
app.use('/url', urlRoute)

// For redirecting short URLs
app.use('/', redirectRoute) // ✅ IMPORTANT

app.listen(PORT, () => {
    console.log(`server is running at the port : ${PORT}`)
})


// Brackets {} → you exported an object → must match property names
// No brackets → you exported a single value → free to name anything on import//
//used {} while exporting then use {} also in importing and vice versa 
//example -> 
// // controllers/url.js
// module.exports = handleGenerateNewShortUrl
//  const myHandler = require('./controllers/url')  // ✅ works
// const shortenUrl = require('./controllers/url') // ✅ also works

