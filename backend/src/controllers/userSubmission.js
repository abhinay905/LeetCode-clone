const Problem = require('../models/Problem');
// Make sure you have a Submission model created to track user attempts!
const Submission = require('../models/Submission'); 
const { executeCode } = require('../utils/problemUtility');

const submitCode = async (req, res) => {
    try {
        const problemId = req.params.id;
        const { code, language } = req.body;
        
        // Extracted from your userMiddleware's JWT verification
        const userId = req.result._id; 

        // 1. Fetch the problem to get the test cases
        const problem = await Problem.findById(problemId);
        if (!problem) {
            return res.status(404).send("Problem not found");
        }

        // 2. Combine all test cases for validation
        const allTestCases = [...problem.visibleTestCases, ...problem.hiddenTestCases];

        // 3. Loop through and execute each test case via JDoodle
        for (let i = 0; i < allTestCases.length; i++) {
            const testCase = allTestCases[i];
            
            // Run JDoodle API
            const result = await executeCode(code, language, testCase.input);

            if (!result || typeof result.output === 'undefined') {
                return res.status(500).json({ status: "Error", message: "JDoodle execution failed." });
            }

            const actualOutput = result.output.trim();
            const expectedOutput = testCase.output.trim();

            // 4. Check for Wrong Answer (WA)
            if (actualOutput !== expectedOutput) {
                // Save the failed attempt to the database
                await Submission.create({
                    userId, problemId, code, language, status: 'wrong answer'
                });

                return res.status(200).json({
                    status: "wrong answer",
                    message: `Test case ${i + 1} failed.`,
                    failedTestCase: {
                        input: testCase.input,
                        expectedOutput: expectedOutput,
                        actualOutput: actualOutput
                    }
                });
            }
        }

        // 5. If the loop finishes without returning, the code passed everything!
        await Submission.create({
            userId, problemId, code, language, status: 'accepted'
        });

        return res.status(200).json({
            status: "accepted",
            message: "All test cases passed!"
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Server Error during submission: " + error.message);
    }
};

module.exports = { submitCode };