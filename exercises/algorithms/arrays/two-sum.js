/*
 * LeetCode 1: Two Sum
 * Difficulty: Easy 
 *
 * Given an array of integers nums and a target,
 * return the indices of two numbers whose sum
 * equals the target.
 *
 * Example:
 * Input: nums = [2, 7, 11, 15], target = 9
 * Output: [0, 1]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function twoSum(nums,target){
	const map = new Map();
	for (let i = 0; i < nums.length; i++){
		const temp = target - nums[i];
		if (map.has(temp)){
			return [map.get(temp),i];
		}
		map.set(nums[i],i);
	}

	return [];
}
console.log(twoSum([2,7,11,15],9));

