const {getVehicleDiagnosis} = require("../services/aiservices");
const diag = async (req , res)=>{
    try{
        const {problem} = req.body;
        if (!problem || typeof problem !== "string" || !problem.trim()){
            return res.status(400).json({
                message : "Provide a valid problem"
            });
        }
        if (problem.length>1000){
            return res.status(400).json({
                message : "Where the content in the problem must be under the 1000 characters"
            });
        }
        const result = await getVehicleDiagnosis(problem.trim());
        res.status(200).json({
            message : "WHere the vehicle diagnosis completed",
            data : result
        });
    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "Unable to diagnosis vehicle"
        });
    }
}
module.exports= { diag} ;