/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
function plusone(n) {
  return n + 1;
}
function plusI(n, i) {
  return n + i;
}
function constant() {
  return 42;
}

var map = function (arr, fn) {
  const res = [];
  for (let i = 0; i < arr.length; i++) {
    res.push(fn(arr[i],i))
  }
  return res
};
const res = map([1, 2, 3],plusone );
