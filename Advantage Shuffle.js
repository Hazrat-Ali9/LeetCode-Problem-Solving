var advantageCount = function(nums1, nums2) {
    nums1.sort((a, b) => a - b);

    let sortedNums2 = nums2.map((value, index) => [value, index]);

    sortedNums2.sort((a, b) => b[0] - a[0]);

    let result = new Array(nums1.length);

    let left = 0;
    let right = nums1.length - 1;

    for (let [value, index] of sortedNums2) {

        if (nums1[right] > value) {
            result[index] = nums1[right];
            right--;
        } 
        else {
          
            result[index] = nums1[left];
            left++;
        }
    }

    return result;
};

