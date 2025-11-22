function maxNumber(element) {
    var max = element[0];
    for (var num of element) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

console.log(maxNumber([22, 44, 66]));
console.log(maxNumber([-17, 7, -700]));
console.log(maxNumber([-1, -2432, -65, -15]));

