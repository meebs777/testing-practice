import * as tdd from "./tdd.js"

test('String is capitalized', () => {
    let testString = "diamond";
    let capitalized = tdd.capitalize(testString);
    expect(capitalized).toBe("Diamond");
});

test('String is reversed', () => {
    let testString = "diamond";
    let reversed = tdd.reverseString(testString);
    expect(reversed).toBe("dnomaid");
})

test('Calculator functions', () => {
    expect(tdd.calculator.add(6, 7)).toBe(13);
    expect(tdd.calculator.sub(9, 2)).toBe(7);
    expect(tdd.calculator.mul(7, 7)).toBe(49);
    expect(tdd.calculator.div(10, 5)).toBe(2);
    
})

test('Wrapping z to a', () => {
    expect(tdd.caesarCipher('xyz', 3)).toBe('abc');
})

test('Case preservation', () => {
    expect(tdd.caesarCipher('HeLLo', 3)).toBe('KhOOr');
})

test('Punctuation', () => {
    expect(tdd.caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})

test('Return object with specific properties', () => {
    const data = tdd.analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(data).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    });
})