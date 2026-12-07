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
