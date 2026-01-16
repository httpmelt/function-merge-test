import { merge } from '../src/merge';

describe('merge function', () => {
    test('merge three empty arrays', () => {
        expect(merge([], [], [])).toEqual([]);
    });

    test('merge arrays with single elements', () => {
        expect(merge([1], [3], [2])).toEqual([1, 2, 3]);
    });

    test('merge standard sorted arrays', () => {
        const c1 = [1, 3, 5];
        const c2 = [2, 4, 6];
        const c3 = [9, 8, 7]; // descending
        const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        expect(merge(c1, c2, c3)).toEqual(expected);
    });

    test('handle arrays with different lengths', () => {
        const c1 = [1, 5];
        const c2 = [2, 4, 6, 8];
        const c3 = [10, 3];
        const expected = [1, 2, 3, 4, 5, 6, 8, 10];
        expect(merge(c1, c2, c3)).toEqual(expected);
    });

    test('handle arrays with negative numbers', () => {
        const c1 = [-10, -5];
        const c2 = [-8, 0];
        const c3 = [5, -4];
        const expected = [-10, -8, -5, -4, 0, 5];
        expect(merge(c1, c2, c3)).toEqual(expected);
    });

    test('handle arrays with duplicates', () => {
        const c1 = [1, 1, 3];
        const c2 = [1, 2];
        const c3 = [3, 2];
        const expected = [1, 1, 1, 2, 2, 3, 3];
        expect(merge(c1, c2, c3)).toEqual(expected);
    });

    test('handle one empty array', () => {
        const c1 = [1, 2];
        const c2: number[] = [];
        const c3 = [4, 3];
        expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4]);
    });

    test('handle large numbers', () => {
        const max = Number.MAX_SAFE_INTEGER;
        const c1 = [max - 2, max];
        const c2 = [max - 1];
        const c3 = [max - 3];
        const expected = [max - 3, max - 2, max - 1, max];
        expect(merge(c1, c2, c3)).toEqual(expected);
    });

    test('handle zero explicitly', () => {
        const c1 = [0, 0];
        const c2 = [0];
        const c3 = [0, 0];
        expect(merge(c1, c2, c3)).toEqual([0, 0, 0, 0, 0]);
    });
});
