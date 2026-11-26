
var findKthPositive = function(arr, k) {

    let counter = 0;
    let num = 1;

    while (counter < k) {

        let found = false;

        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === num) {
                found = true;
                break;
            }
        }

        if (!found) {
            counter++;
        }

        if (counter === k) {
            return num;
        }

        num++;
    }
};

console.log(findKthPositive([1, 2, 3, 4], 2)); 
console.log(findKthPositive([2, 3, 4, 7, 11], 5)); 
