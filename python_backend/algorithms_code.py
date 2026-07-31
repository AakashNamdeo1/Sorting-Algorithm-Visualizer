"""
Python Source Code and Metadata for Visualized Sorting Algorithms.
"""

ALGORITHMS_INFO = {
    "bubble_sort": {
        "id": "bubble_sort",
        "name": "Bubble Sort",
        "category": "Comparison Sort",
        "time_complexity": {
            "best": "O(N)",
            "average": "O(N²)",
            "worst": "O(N²)"
        },
        "space_complexity": "O(1)",
        "stable": True,
        "in_place": True,
        "description": "Repeatedly steps through the Python list, compares adjacent elements and swaps them if they are in the wrong order.",
        "code": """def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr"""
    },
    "selection_sort": {
        "id": "selection_sort",
        "name": "Selection Sort",
        "category": "Comparison Sort",
        "time_complexity": {
            "best": "O(N²)",
            "average": "O(N²)",
            "worst": "O(N²)"
        },
        "space_complexity": "O(1)",
        "stable": False,
        "in_place": True,
        "description": "Finds the minimum element from the unsorted part of the list and swaps it with the first unsorted element.",
        "code": """def selection_sort(arr):
    n = len(arr)
    for i in range(n):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr"""
    },
    "insertion_sort": {
        "id": "insertion_sort",
        "name": "Insertion Sort",
        "category": "Comparison Sort",
        "time_complexity": {
            "best": "O(N)",
            "average": "O(N²)",
            "worst": "O(N²)"
        },
        "space_complexity": "O(1)",
        "stable": True,
        "in_place": True,
        "description": "Builds the final sorted list one item at a time by inserting each element into its proper position.",
        "code": """def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr"""
    },
    "merge_sort": {
        "id": "merge_sort",
        "name": "Merge Sort",
        "category": "Divide and Conquer",
        "time_complexity": {
            "best": "O(N log N)",
            "average": "O(N log N)",
            "worst": "O(N log N)"
        },
        "space_complexity": "O(N)",
        "stable": True,
        "in_place": False,
        "description": "Recursively splits the list into halves, sorts each half, and merges the sorted halves back together.",
        "code": """def merge_sort(arr, l=0, r=None):
    if r is None:
        r = len(arr) - 1
    if l < r:
        m = (l + r) // 2
        merge_sort(arr, l, m)
        merge_sort(arr, m + 1, r)
        merge(arr, l, m, r)

def merge(arr, l, m, r):
    left = arr[l:m+1]
    right = arr[m+1:r+1]
    i = j = 0
    k = l
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            arr[k] = left[i]; i += 1
        else:
            arr[k] = right[j]; j += 1
        k += 1
    while i < len(left):
        arr[k] = left[i]; i += 1; k += 1
    while j < len(right):
        arr[k] = right[j]; j += 1; k += 1"""
    },
    "quick_sort": {
        "id": "quick_sort",
        "name": "Quick Sort",
        "category": "Divide and Conquer",
        "time_complexity": {
            "best": "O(N log N)",
            "average": "O(N log N)",
            "worst": "O(N²)"
        },
        "space_complexity": "O(log N)",
        "stable": False,
        "in_place": True,
        "description": "Picks an element as a pivot and partitions the list around the pivot such that smaller elements go left and larger right.",
        "code": """def quick_sort(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        p_idx = partition(arr, low, high)
        quick_sort(arr, low, p_idx - 1)
        quick_sort(arr, p_idx + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1"""
    },
    "heap_sort": {
        "id": "heap_sort",
        "name": "Heap Sort",
        "category": "Selection Sort / Tree",
        "time_complexity": {
            "best": "O(N log N)",
            "average": "O(N log N)",
            "worst": "O(N log N)"
        },
        "space_complexity": "O(1)",
        "stable": False,
        "in_place": True,
        "description": "Transforms the list into a Max-Binary Heap tree structure, repeatedly extracts the maximum root element.",
        "code": """def heap_sort(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        heapify(arr, n, i)
    for i in range(n - 1, 0, -1):
        arr[0], arr[i] = arr[i], arr[0]
        heapify(arr, i, 0)

def heapify(arr, n, root):
    largest = root
    left, right = 2 * root + 1, 2 * root + 2
    if left < n and arr[left] > arr[largest]:
        largest = left
    if right < n and arr[right] > arr[largest]:
        largest = right
    if largest != root:
        arr[root], arr[largest] = arr[largest], arr[root]
        heapify(arr, n, largest)"""
    },
    "shell_sort": {
        "id": "shell_sort",
        "name": "Shell Sort",
        "category": "Comparison Sort",
        "time_complexity": {
            "best": "O(N log N)",
            "average": "O(N log N)",
            "worst": "O(N²)"
        },
        "space_complexity": "O(1)",
        "stable": False,
        "in_place": True,
        "description": "Generalization of insertion sort that allows exchanges of items that are far apart using a diminishing gap sequence.",
        "code": """def shell_sort(arr):
    n = len(arr)
    gap = n // 2
    while gap > 0:
        for i in range(gap, n):
            temp = arr[i]
            j = i
            while j >= gap and arr[j - gap] > temp:
                arr[j] = arr[j - gap]
                j -= gap
            arr[j] = temp
        gap //= 2
    return arr"""
    },
    "cocktail_sort": {
        "id": "cocktail_sort",
        "name": "Cocktail Shaker Sort",
        "category": "Comparison Sort",
        "time_complexity": {
            "best": "O(N)",
            "average": "O(N²)",
            "worst": "O(N²)"
        },
        "space_complexity": "O(1)",
        "stable": True,
        "in_place": True,
        "description": "Bidirectional variant of Bubble Sort that traverses the list in both directions alternately.",
        "code": """def cocktail_sort(arr):
    swapped = True
    start, end = 0, len(arr) - 1
    while swapped:
        swapped = False
        for i in range(start, end):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        if not swapped: break
        end -= 1; swapped = False
        for i in range(end - 1, start - 1, -1):
            if arr[i] > arr[i + 1]:
                arr[i], arr[i + 1] = arr[i + 1], arr[i]
                swapped = True
        start += 1
    return arr"""
    },
    "radix_sort": {
        "id": "radix_sort",
        "name": "Radix Sort",
        "category": "Non-Comparison Sort",
        "time_complexity": {
            "best": "O(N * d)",
            "average": "O(N * d)",
            "worst": "O(N * d)"
        },
        "space_complexity": "O(N + k)",
        "stable": True,
        "in_place": False,
        "description": "Non-comparative sorting algorithm that sorts integers digit by digit starting from least significant digit (LSD).",
        "code": """def radix_sort(arr):
    if not arr: return arr
    max_val = max(arr)
    exp = 1
    while max_val // exp > 0:
        counting_sort_by_digit(arr, exp)
        exp *= 10
    return arr"""
    }
}
