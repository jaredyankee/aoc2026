import { ProblemData } from "./data";

const PROBLEM_DATA = ProblemData;

export class ProblemFactory {
    problem: Object | null = null;

    constructor (id: string | null = null) {
        if (id !== null && id in PROBLEM_DATA) {
            this.problem = PROBLEM_DATA[id];
        }
    }

    getProblem (id: string) {
        if (id in PROBLEM_DATA) {
            return PROBLEM_DATA[id];
        }
    }
}
