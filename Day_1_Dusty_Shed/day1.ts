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
// finds the keys with the highest value (returns 'ranks' number of keys in an array)
function maxRanks (rankings: Map<number, number>, ranks: number): Array<number> {
    return [...rankings.entries()] // sort by the count (entry looks like [id, count])
        .sort((a, b) => b[1] - a[1]) // sort descending
        .slice(0, ranks) // get specified amount
        .map(d => d[0]); // return just the ids
}

function minRanks (rankings: Map<number, number>, ranks: number): Array<number> {
    return [...rankings.entries()]
        .sort((a, b) => a[1] - b[1]) // sort ascending
        .slice(0, ranks)
        .map(d => d[0]);
}
export function day1 (data: any): Object {
    if (!data?.ids) {
        throw new Error("Required parameter 'ids' is not defined for day1 solution.")
    }
    if (!data?.ranks) {
        throw new Error("Required parameter 'ranks' is not defined for day1 solution.");
    }

}
