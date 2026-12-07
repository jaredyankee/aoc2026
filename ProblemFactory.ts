import { ProblemData } from "./ProblemData";

const PROBLEM_DATA = ProblemData;

export class ProblemFactory {
    problem: Problem | null = null;
    solution: any = null;

    constructor (id: string | null = null) {
        if (id !== null && id in PROBLEM_DATA) {
            this.problem = PROBLEM_DATA[id];
        }
    }

    getProblemById (id: string) {
        if (id in PROBLEM_DATA) {
            return PROBLEM_DATA[id];
        }
    }
    getProblem () {
        return this.problem;
    }

    getSolution () {
        return this.solution;
    }

    solveActiveProblem () {
        if (!this.problem) {
            throw new Error("There is no active problem");
        }
        this.solution = this.problem.fn(this.problem.parameters);
    }

    testActiveProblem () {
        if (!this.problem) {
            throw new Error("There is no active problem");
        }
        for (const test of this.problem.tests) {
            let solution = this.problem.fn(test, 2);
            console.log(`
================
INPUTS:
${Object.keys(test).map(k => `${k}: ${test[k]}`).join("\n")}    
================
RESULT:
${typeof solution === "object" ? JSON.stringify(solution, null, 2) : solution}
================
            `);
        }
    }

    

    solveProblemById (id: string) {
        this.problem = this.getProblemById(id);
        this.solveActiveProblem();
    }

    testProblemById (id: string) {
        this.problem = this.getProblemById(id);
        this.testActiveProblem();
    }

    logSolution () {

        const details = `
===========================
  ${this?.problem?.title ?? "Unknown Problem Id"}
===========================
        `;
        console.log(details)
        if (typeof this.solution == "object") {
            console.log(`
${JSON.stringify(this.solution, null, 2)}
            `);
        } else {
            console.log(`
${this.solution}
            `);
        }
        console.log(`
===========================    
        `)
    }
    log () {
        
    }
} 

export class Problem {
    id: String = "";
    title: String = "";
    tests: Array<any> = [];
    parameters: any;
    fn: Function | any;
}
