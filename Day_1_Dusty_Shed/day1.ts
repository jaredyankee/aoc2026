// day1.ts
import { ProblemFactory } from "../ProblemFactory";

// finds the id that occurs the most in the Array of ids
function rankByOccurences (ids: Array<number>): Map<number, number> {
    const hashMap: Map<number, number> = new Map();
    for (const id of ids) {
        if (!hashMap.has(id)) {
            hashMap.set(id, 1);
        } else {
            hashMap.set(id, (hashMap.get(id) ?? 0) + 1); 
        }

    }
    return hashMap;
}
export function day1 (data: any): Object {
    if (!data?.ids) {
        throw new Error("Required parameter 'ids' is not defined for day1 solution.")
    }
    if (!data?.ranks) {
        throw new Error("Required parameter 'ranks' is not defined for day1 solution.");
    }

}
