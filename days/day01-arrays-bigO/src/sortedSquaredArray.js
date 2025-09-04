// Two-pointer O(n)
function sortedSquaredArray(arr) {
  const n = arr.length;
  const out = new Array(n);
  let l = 0, r = n - 1, k = n - 1;

  while (l <= r) {
    const left = arr[l] * arr[l];
    const right = arr[r] * arr[r];
    if (left > right) {
      out[k--] = left;
      l++;
    } else {
      out[k--] = right;
      r--;
    }
  }
  return out;
}

module.exports = { sortedSquaredArray };
