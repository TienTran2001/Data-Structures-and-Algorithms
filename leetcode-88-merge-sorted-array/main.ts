/**
 * understand the problem
 * design the solution
 * Implement the solution
 * text - manually walk them
 * optimize
 */

// solution 1
// ném tất cả các phần tử của nums2 vào nums1 rồi sort
function mergeSolution1(
  nums1: number[],
  m: number,
  nums2: number[],
  n: number
): void {
  nums1.splice(m, n, ...nums2);
  nums1.sort((a, b) => a - b); // O(nlogn)
}

// solution 2
// sử dụng một mảng tạm để lưu chữ kết quả sau đó duyệt từ trái qua phải để so sánh từng phần tử ở 2 mảng rồi thêm vào mảng kết quả
// O(m + n) extra space
function mergeSolution2(
  nums1: number[],
  m: number,
  nums2: number[],
  n: number
): void {
  const result: number[] = [];
  let i = 0,
    j = 0;

  while (i < m && j < n) {
    if (nums1[i] < nums2[j]) result.push(nums1[i++]);
    else result.push(nums2[j++]);
  }

  // truong hop phan con lai
  if (i < m) result.push(...nums1.slice(i, m));
  if (j < n) result.push(...nums2.slice(j, n));

  nums1 = result.splice(0, m + n, ...result);
}

// solution 3
// O(m + n) not extra space
function mergeSolution3(
  nums1: number[],
  m: number,
  nums2: number[],
  n: number
): void {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k] = nums1[i--];
    } else {
      nums1[k] = nums2[j--];
    }
    k--;
  }
}
