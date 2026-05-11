function getAbbr(str) {
    let words = str.split(" ");
    let result = "";

    for (let i = 0; i < words.length; i++) {
        result += words[i][0].toUpperCase() + ".";
    }

    return result;
}

console.log(getAbbr("John Doe"));