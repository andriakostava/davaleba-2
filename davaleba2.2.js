function getSumOfDigit(num) {
    let sum = 0;
    let str = num.toString();

    for (let i = 0; i < str.length; i++) {
        sum += Number(str[i]);
    }

    return sum;
}
console.log(getSumOfDigit(123));