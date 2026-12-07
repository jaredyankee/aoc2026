import { ProblemFactory } from "./ProblemFactory";

// npx tsx tests.ts <id>
function Test (id: string): void {
    if (!id) {
        throw new Error("Missing required parameter 'id'. Did you run this using `npx tsx tests.ts <id>` format?");
    }
    const tester: ProblemFactory = new ProblemFactory();
    if (id.includes("-test")) {
        tester.testProblemById(id);
    } else {
        tester.solveProblemById(id);
    }
    tester.logSolution();
}

Test(process.argv[2]);
