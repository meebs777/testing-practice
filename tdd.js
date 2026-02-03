export function capitalize(string) {
    let capital = string.at(0).toUpperCase();
    let rest = string.slice(1);
    return capital.concat(rest);
}

export function reverseString(string) {
    const arr = string.split("");
    return arr.reverse().join("");
}

export const calculator = (function () {
  const add = (a, b) => a + b;
  const sub = (a, b) => a - b;
  const mul = (a, b) => a * b;
  const div = (a, b) => a / b;

  return { add, sub, mul, div };
})();

export function caesarCipher(string, shift) {
    const arr = string.split("");
    const mapped = arr.map((x) => {
        if (x.charCodeAt(0) < 65 || x.charCodeAt(0) > 122  ) {
            return x.charCodeAt(0);
        }
        if (x.charCodeAt(0) > 90 && x.charCodeAt(0) < 65) {
            return x.charCodeAt(0)
        }
        let newCode = x.charCodeAt(0) + shift;
        if (newCode > 122) {
           return newCode = newCode - 123 + 97;
        }
        if (newCode > 90 && x.charCodeAt(0) <= 90) {
            return newCode = newCode - 91 + 65;
        }
        return newCode;
    })
    const newMapped = mapped.map((x) => String.fromCharCode(x));
    return newMapped.join("");
}

export function analyzeArray(array) {
    const length = array.length;
    const average = array.reduce((acc, curr) => acc + curr) / length;
    let max = array[0];
    let min = array[0];
    for (let i = 0; i < length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
        if (array[i] < min) {
            min = array[i];
        }
    }


    return { average, length, max, min };
}