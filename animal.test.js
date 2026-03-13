const countFourLeggedAnimals = require('./animal');

describe("Normal cases", () => {

    test("example case", () => {
        expect(countFourLeggedAnimals(['lion','monkey','deer','snake','elephant']))
        .toBe(3);
    });

    test("single four leg animal", () => {
        expect(countFourLeggedAnimals(['frog','horse','spider','ant']))
        .toBe(1);
    });

    test("multiple four leg animals", () => {
        expect(countFourLeggedAnimals(['dog','cat','lion']))
        .toBe(3);
    });

});


describe("Edge cases", () => {

    test("empty array", () => {
        expect(countFourLeggedAnimals([])).toBe(0);
    });

    test("no four leg animals", () => {
        expect(countFourLeggedAnimals(['snake','worm','spider']))
        .toBe(0);
    });

    test("case insensitive input", () => {
        expect(countFourLeggedAnimals(['Lion','DOG','cat']))
        .toBe(3);
    });

});