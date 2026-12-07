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

    solveProblemById (id: string) {
        this.problem = this.getProblemById(id);
        this.solveActiveProblem();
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
} 

export class Problem {
    id: String = "";
    title: String = "";
    parameters: any;
    fn: Function | any;
}
