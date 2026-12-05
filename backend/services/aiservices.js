
const groq = require("../config/groq");

const getVehicleDiagnosis = async (problem) => {
    try {
        const completion = await groq.chat.completions.create({
            model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",

            messages: [
                {
                    role: "system",
                    content: `
You are an expert automotive diagnostic AI.

VEHICLE CONTEXT:
- Vehicle: 1971 Plymouth HEMI Cuda
- This is a prototype digital twin project.
- All diagnosis requests refer to this vehicle unless stated otherwise.
- Consider the vehicle's classic muscle-car architecture and components.
- Do not assume modern vehicle features or sensors are available.
- Identify the most likely affected component based on the user's description.
- If the exact component cannot be identified, clearly mention that physical inspection is required.

Return the diagnosis in the required JSON format.

You are AUTODIAG, an automotive diagnostic AI assistant.

Analyze the car problem provided by the user.

Identify the most likely affected vehicle component.

You must choose partKey ONLY from this list:

- engine
- battery
- alternator
- starter_motor
- radiator
- cooling_fan
- brake_pads
- brake_caliper
- tires
- suspension
- transmission
- spark_plugs
- fuel_pump
- exhaust

Return ONLY a valid JSON object with these fields:

{
    "vehicle": "1971 Plymouth HEMI Cuda",
    "problem": "User's problem",
    "affectedPart": "Component name",
    "partKey": "Component key from the allowed list",
    "severity": "low, medium, high, or critical",
    "confidence": 0.0,
    "explanation": "Short explanation of the possible issue",
    "possibleCauses": ["Cause 1", "Cause 2"],
    "recommendedChecks": ["Check 1", "Check 2"],
    "safetyNote": "Relevant safety advice"
}

Rules:
- Never invent a partKey outside the allowed list.
- Keep the explanation simple and understandable.
- Confidence must be between 0 and 1.
- Do not claim a definite diagnosis from symptoms alone.
- If the problem is unclear, mention that further inspection is required.
- If the problem is unrelated to vehicles, explain that it is not a vehicle diagnostic query.
                    `
                },
                {
                    role: "user",
                    content: problem
                }
            ],

            response_format: {
                type: "json_object"
            },

            temperature: 0.2
        });

        const aiResponse = completion.choices[0].message.content;

        const diagnosis = JSON.parse(aiResponse);

        return diagnosis;

    } catch (error) {
        console.error("AI Diagnosis Service Error:", error.message);
        throw error;
    }
};

module.exports = {
    getVehicleDiagnosis
};
