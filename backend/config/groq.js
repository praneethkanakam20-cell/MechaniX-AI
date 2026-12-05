const Groq = require("groq-sdk");
require("dotenv").config();
if (!process.env.GROQ_API_KEY){
    throw new Error("Groq api key  is required");
}
const groq = new Groq({
    apiKey : process.env.GROQ_API_KEY
});
module.exports = groq;