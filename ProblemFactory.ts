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
} 

export class Problem {
    id: String = "";
    title: String = "";
    parameters: any;
    fn: Function | any;
}
