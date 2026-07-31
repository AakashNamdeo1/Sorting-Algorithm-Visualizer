"""
Python Sorting Algorithm Engine with Tracing Capabilities.
Generates detailed execution steps for visualization.
"""

import copy
from typing import List, Dict, Any, Tuple

class SortingTracer:
    def __init__(self, arr: List[int]):
        self.initial_array = list(arr)
        self.array = list(arr)
        self.steps = []
        self.comparisons = 0
        self.swaps = 0
        self.array_accesses = 0
        # Initial step
        self.add_step(
            comparing=[],
            swapping=[],
            sorted_indices=[],
            line_number=1,
            description="Initial state of the array."
        )

    def add_step(
        self,
        comparing: List[int] = None,
        swapping: List[int] = None,
        sorted_indices: List[int] = None,
        pivot_index: int = None,
        active_range: Tuple[int, int] = None,
        line_number: int = None,
        description: str = "",
        vars_state: Dict[str, Any] = None
    ):
        self.steps.append({
            "step": len(self.steps),
            "array": list(self.array),
            "comparing": comparing or [],
            "swapping": swapping or [],
            "sorted": sorted_indices or [],
            "pivot": pivot_index,
            "range": list(active_range) if active_range else None,
            "line_number": line_number,
            "description": description,
            "vars": vars_state or {},
            "metrics": {
                "comparisons": self.comparisons,
                "swaps": self.swaps,
                "accesses": self.array_accesses
            }
        })

    def compare(self, i: int, j: int, line_number: int = None, desc: str = "", sorted_indices: List[int] = None, pivot: int = None, active_range: Tuple[int, int] = None, vars_state: Dict[str, Any] = None) -> bool:
        self.comparisons += 1
        self.array_accesses += 2
        val_i = self.array[i]
        val_j = self.array[j]
        description = desc or f"Comparing Python list elements arr[{i}] ({val_i}) and arr[{j}] ({val_j})."
        
        self.add_step(
            comparing=[i, j],
            sorted_indices=sorted_indices,
            pivot_index=pivot,
            active_range=active_range,
            line_number=line_number,
            description=description,
            vars_state=vars_state
        )
        return val_i > val_j

    def swap(self, i: int, j: int, line_number: int = None, desc: str = "", sorted_indices: List[int] = None, pivot: int = None, active_range: Tuple[int, int] = None, vars_state: Dict[str, Any] = None):
        if i == j:
            return
        self.swaps += 1
        self.array_accesses += 4
        val_i = self.array[i]
        val_j = self.array[j]
        self.array[i], self.array[j] = self.array[j], self.array[i]
        
        description = desc or f"Swapping Python list elements arr[{i}] ({val_i}) and arr[{j}] ({val_j})."
        self.add_step(
            swapping=[i, j],
            sorted_indices=sorted_indices,
            pivot_index=pivot,
            active_range=active_range,
            line_number=line_number,
            description=description,
            vars_state=vars_state
        )

    def set_val(self, idx: int, val: int, line_number: int = None, desc: str = "", sorted_indices: List[int] = None, pivot: int = None, active_range: Tuple[int, int] = None, vars_state: Dict[str, Any] = None):
        self.array_accesses += 1
        old_val = self.array[idx]
        self.array[idx] = val
        description = desc or f"Writing value {val} to Python list index arr[{idx}] (was {old_val})."
        self.add_step(
            swapping=[idx],
            sorted_indices=sorted_indices,
            pivot_index=pivot,
            active_range=active_range,
            line_number=line_number,
            description=description,
            vars_state=vars_state
        )

# --------------------------
# ALGORITHMS IMPLEMENTATION
# --------------------------

def trace_bubble_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)
    sorted_set = set()

    # Code lines map:
    # 1: def bubble_sort(arr):
    # 2:     n = len(arr)
    # 3:     for i in range(n):
    # 4:         swapped = False
    # 5:         for j in range(0, n - i - 1):
    # 6:             if arr[j] > arr[j + 1]:
    # 7:                 arr[j], arr[j + 1] = arr[j + 1], arr[j]
    # 8:                 swapped = True
    # 9:         if not swapped: break

    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            cur_sorted = list(sorted_set)
            vars_s = {"i": i, "j": j, "n": n, "swapped": swapped}
            if tracer.compare(j, j + 1, line_number=6, sorted_indices=cur_sorted, vars_state=vars_s):
                tracer.swap(j, j + 1, line_number=7, sorted_indices=cur_sorted, vars_state=vars_s)
                swapped = True
        sorted_set.add(n - i - 1)
        tracer.add_step(
            sorted_indices=list(sorted_set),
            line_number=9,
            description=f"Pass {i+1} completed. Element at index {n - i - 1} ({tracer.array[n - i - 1]}) is in final sorted position.",
            vars_state={"i": i, "swapped": swapped}
        )
        if not swapped:
            break

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Bubble Sort completed successfully! Python list is fully sorted.",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_selection_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)
    sorted_set = set()

    # 1: def selection_sort(arr):
    # 2:     n = len(arr)
    # 3:     for i in range(n):
    # 4:         min_idx = i
    # 5:         for j in range(i + 1, n):
    # 6:             if arr[j] < arr[min_idx]:
    # 7:                 min_idx = j
    # 8:         arr[i], arr[min_idx] = arr[min_idx], arr[i]

    for i in range(n):
        min_idx = i
        cur_sorted = list(sorted_set)
        tracer.add_step(
            comparing=[i],
            sorted_indices=cur_sorted,
            pivot_index=min_idx,
            line_number=4,
            description=f"Pass {i+1}: Assuming minimum is arr[{i}] ({tracer.array[i]}).",
            vars_state={"i": i, "min_idx": min_idx}
        )
        for j in range(i + 1, n):
            vars_s = {"i": i, "j": j, "min_idx": min_idx}
            # Compare arr[j] < arr[min_idx]
            tracer.comparisons += 1
            tracer.array_accesses += 2
            is_smaller = tracer.array[j] < tracer.array[min_idx]
            tracer.add_step(
                comparing=[j, min_idx],
                sorted_indices=cur_sorted,
                pivot_index=min_idx,
                line_number=6,
                description=f"Comparing candidate arr[{j}] ({tracer.array[j]}) with current minimum arr[{min_idx}] ({tracer.array[min_idx]}).",
                vars_state=vars_s
            )
            if is_smaller:
                min_idx = j
                tracer.add_step(
                    comparing=[j],
                    sorted_indices=cur_sorted,
                    pivot_index=min_idx,
                    line_number=7,
                    description=f"New minimum found at index {min_idx} (value = {tracer.array[min_idx]}).",
                    vars_state={"i": i, "j": j, "new_min_idx": min_idx}
                )

        if min_idx != i:
            tracer.swap(i, min_idx, line_number=8, sorted_indices=cur_sorted, pivot=min_idx, vars_state={"i": i, "min_idx": min_idx})
        
        sorted_set.add(i)
        tracer.add_step(
            sorted_indices=list(sorted_set),
            line_number=3,
            description=f"Element at index {i} ({tracer.array[i]}) is placed in sorted order.",
            vars_state={"i": i, "sorted_count": len(sorted_set)}
        )

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Selection Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_insertion_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)

    # 1: def insertion_sort(arr):
    # 2:     for i in range(1, len(arr)):
    # 3:         key = arr[i]
    # 4:         j = i - 1
    # 5:         while j >= 0 and arr[j] > key:
    # 6:             arr[j + 1] = arr[j]
    # 7:             j -= 1
    # 8:         arr[j + 1] = key

    for i in range(1, n):
        key = tracer.array[i]
        j = i - 1
        cur_sorted = list(range(i))
        tracer.add_step(
            comparing=[i],
            sorted_indices=cur_sorted,
            pivot_index=i,
            line_number=3,
            description=f"Selected key element arr[{i}] = {key} to insert into sorted left portion arr[0..{i-1}].",
            vars_state={"i": i, "key": key, "j": j}
        )

        while j >= 0:
            tracer.comparisons += 1
            tracer.array_accesses += 1
            vars_s = {"i": i, "key": key, "j": j}
            if tracer.array[j] > key:
                tracer.add_step(
                    comparing=[j],
                    sorted_indices=cur_sorted,
                    pivot_index=i,
                    line_number=5,
                    description=f"arr[{j}] ({tracer.array[j]}) > key ({key}), shifting arr[{j}] right to index {j+1}.",
                    vars_state=vars_s
                )
                tracer.set_val(j + 1, tracer.array[j], line_number=6, sorted_indices=cur_sorted, pivot=i, vars_state=vars_s)
                j -= 1
            else:
                tracer.add_step(
                    comparing=[j],
                    sorted_indices=cur_sorted,
                    pivot_index=i,
                    line_number=5,
                    description=f"arr[{j}] ({tracer.array[j]}) <= key ({key}). Found insertion position at index {j+1}.",
                    vars_state=vars_s
                )
                break

        tracer.set_val(j + 1, key, line_number=8, sorted_indices=list(range(i + 1)), pivot=j + 1, vars_state={"i": i, "key": key, "inserted_at": j + 1})

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Insertion Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_merge_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)
    sorted_so_far = set()

    # 1: def merge_sort(arr, l, r):
    # 2:     if l < r:
    # 3:         m = (l + r) // 2
    # 4:         merge_sort(arr, l, m)
    # 5:         merge_sort(arr, m + 1, r)
    # 6:         merge(arr, l, m, r)

    def merge(l: int, m: int, r: int):
        left_sub = tracer.array[l:m+1]
        right_sub = tracer.array[m+1:r+1]
        
        i = j = 0
        k = l
        
        tracer.add_step(
            active_range=(l, r),
            pivot_index=m,
            line_number=6,
            description=f"Merging sorted sub-arrays arr[{l}..{m}] and arr[{m+1}..{r}].",
            vars_state={"l": l, "m": m, "r": r}
        )

        while i < len(left_sub) and j < len(right_sub):
            tracer.comparisons += 1
            tracer.array_accesses += 2
            v_left = left_sub[i]
            v_right = right_sub[j]
            
            vars_s = {"left_val": v_left, "right_val": v_right, "k": k}
            
            if v_left <= v_right:
                tracer.add_step(
                    comparing=[l + i, m + 1 + j],
                    active_range=(l, r),
                    line_number=6,
                    description=f"Comparing left element {v_left} <= right element {v_right}. Placing {v_left} at index {k}.",
                    vars_state=vars_s
                )
                tracer.set_val(k, v_left, line_number=6, active_range=(l, r), vars_state=vars_s)
                i += 1
            else:
                tracer.add_step(
                    comparing=[l + i, m + 1 + j],
                    active_range=(l, r),
                    line_number=6,
                    description=f"Comparing left element {v_left} > right element {v_right}. Placing {v_right} at index {k}.",
                    vars_state=vars_s
                )
                tracer.set_val(k, v_right, line_number=6, active_range=(l, r), vars_state=vars_s)
                j += 1
            k += 1

        while i < len(left_sub):
            tracer.set_val(k, left_sub[i], line_number=6, active_range=(l, r), desc=f"Copying remaining left element {left_sub[i]} to index {k}.")
            i += 1
            k += 1

        while j < len(right_sub):
            tracer.set_val(k, right_sub[j], line_number=6, active_range=(l, r), desc=f"Copying remaining right element {right_sub[j]} to index {k}.")
            j += 1
            k += 1

        if l == 0 and r == n - 1:
            for idx in range(l, r + 1):
                sorted_so_far.add(idx)

    def merge_sort_rec(l: int, r: int):
        if l < r:
            m = (l + r) // 2
            tracer.add_step(
                active_range=(l, r),
                pivot_index=m,
                line_number=3,
                description=f"Dividing array range [{l}..{r}] at midpoint m = {m}.",
                vars_state={"l": l, "r": r, "m": m}
            )
            merge_sort_rec(l, m)
            merge_sort_rec(m + 1, r)
            merge(l, m, r)

    merge_sort_rec(0, n - 1)

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Merge Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_quick_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)
    sorted_indices_set = set()

    # 1: def quick_sort(arr, low, high):
    # 2:     if low < high:
    # 3:         pivot_idx = partition(arr, low, high)
    # 4:         quick_sort(arr, low, pivot_idx - 1)
    # 5:         quick_sort(arr, pivot_idx + 1, high)
    # 6: def partition(arr, low, high):
    # 7:     pivot = arr[high]
    # 8:     i = low - 1
    # 9:     for j in range(low, high):
    # 10:        if arr[j] < pivot:
    # 11:            i += 1; arr[i], arr[j] = arr[j], arr[i]
    # 12:    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    # 13:    return i + 1

    def partition(low: int, high: int) -> int:
        pivot = tracer.array[high]
        i = low - 1
        
        tracer.add_step(
            active_range=(low, high),
            pivot_index=high,
            sorted_indices=list(sorted_indices_set),
            line_number=7,
            description=f"Partitioning subarray [{low}..{high}] choosing pivot = arr[{high}] ({pivot}).",
            vars_state={"low": low, "high": high, "pivot": pivot, "i": i}
        )

        for j in range(low, high):
            tracer.comparisons += 1
            tracer.array_accesses += 2
            val_j = tracer.array[j]
            vars_s = {"low": low, "high": high, "pivot": pivot, "i": i, "j": j, "val_j": val_j}
            
            if val_j < pivot:
                i += 1
                tracer.add_step(
                    comparing=[j, high],
                    active_range=(low, high),
                    pivot_index=high,
                    sorted_indices=list(sorted_indices_set),
                    line_number=10,
                    description=f"arr[{j}] ({val_j}) < pivot ({pivot}). Incrementing i to {i} and swapping arr[{i}] and arr[{j}].",
                    vars_state=vars_s
                )
                tracer.swap(i, j, line_number=11, active_range=(low, high), pivot=high, sorted_indices=list(sorted_indices_set), vars_state=vars_s)
            else:
                tracer.add_step(
                    comparing=[j, high],
                    active_range=(low, high),
                    pivot_index=high,
                    sorted_indices=list(sorted_indices_set),
                    line_number=10,
                    description=f"arr[{j}] ({val_j}) >= pivot ({pivot}). No swap needed.",
                    vars_state=vars_s
                )

        tracer.swap(i + 1, high, line_number=12, active_range=(low, high), pivot=i + 1, sorted_indices=list(sorted_indices_set), desc=f"Placing pivot element {pivot} in its correct sorted position at index {i + 1}.")
        pivot_pos = i + 1
        sorted_indices_set.add(pivot_pos)
        return pivot_pos

    def quick_sort_rec(low: int, high: int):
        if low <= high:
            if low == high:
                sorted_indices_set.add(low)
                tracer.add_step(
                    sorted_indices=list(sorted_indices_set),
                    line_number=2,
                    description=f"Single element at index {low} ({tracer.array[low]}) is sorted.",
                    vars_state={"low": low, "high": high}
                )
                return
            p_idx = partition(low, high)
            quick_sort_rec(low, p_idx - 1)
            quick_sort_rec(p_idx + 1, high)

    quick_sort_rec(0, n - 1)

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Quick Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_heap_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)
    sorted_set = set()

    # 1: def heap_sort(arr):
    # 2:     n = len(arr)
    # 3:     for i in range(n // 2 - 1, -1, -1):
    # 4:         heapify(arr, n, i)
    # 5:     for i in range(n - 1, 0, -1):
    # 6:         arr[0], arr[i] = arr[i], arr[0]
    # 7:         heapify(arr, i, 0)

    def heapify(size: int, root: int):
        largest = root
        left = 2 * root + 1
        right = 2 * root + 2

        tracer.add_step(
            comparing=[root],
            sorted_indices=list(sorted_set),
            pivot_index=root,
            line_number=4,
            description=f"Heapifying subtree rooted at index {root} (value = {tracer.array[root]}). Heap size = {size}.",
            vars_state={"size": size, "root": root, "left": left, "right": right}
        )

        if left < size:
            tracer.comparisons += 1
            tracer.array_accesses += 2
            if tracer.array[left] > tracer.array[largest]:
                largest = left

        if right < size:
            tracer.comparisons += 1
            tracer.array_accesses += 2
            if tracer.array[right] > tracer.array[largest]:
                largest = right

        if largest != root:
            tracer.swap(root, largest, line_number=4, sorted_indices=list(sorted_set), pivot=largest, desc=f"Root arr[{root}] < child arr[{largest}]. Swapping to maintain max-heap property.")
            heapify(size, largest)

    # Build maxheap
    for i in range(n // 2 - 1, -1, -1):
        heapify(n, i)

    tracer.add_step(
        sorted_indices=list(sorted_set),
        line_number=5,
        description="Max-Heap constructed successfully. Starting extraction phase.",
        vars_state={"heap_built": True}
    )

    # Extract elements one by one
    for i in range(n - 1, 0, -1):
        tracer.swap(0, i, line_number=6, sorted_indices=list(sorted_set), desc=f"Extracting max element arr[0] ({tracer.array[0]}) to position {i}.")
        sorted_set.add(i)
        heapify(i, 0)

    sorted_set.add(0)
    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Heap Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_shell_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)

    # 1: def shell_sort(arr):
    # 2:     gap = len(arr) // 2
    # 3:     while gap > 0:
    # 4:         for i in range(gap, n):
    # 5:             temp = arr[i]
    # 6:             j = i
    # 7:             while j >= gap and arr[j - gap] > temp:
    # 8:                 arr[j] = arr[j - gap]
    # 9:                 j -= gap
    # 10:            arr[j] = temp
    # 11:        gap //= 2

    gap = n // 2
    while gap > 0:
        tracer.add_step(
            line_number=3,
            description=f"Gap updated to {gap}. Performing gap-insertion sort.",
            vars_state={"gap": gap}
        )
        for i in range(gap, n):
            temp = tracer.array[i]
            j = i
            tracer.add_step(
                comparing=[i],
                pivot_index=i,
                line_number=5,
                description=f"Inspecting arr[{i}] = {temp} with gap = {gap}.",
                vars_state={"gap": gap, "i": i, "temp": temp, "j": j}
            )

            while j >= gap:
                tracer.comparisons += 1
                tracer.array_accesses += 1
                if tracer.array[j - gap] > temp:
                    tracer.add_step(
                        comparing=[j - gap, j],
                        line_number=7,
                        description=f"arr[{j - gap}] ({tracer.array[j - gap]}) > temp ({temp}). Shifting value right by {gap} positions.",
                        vars_state={"gap": gap, "j": j, "temp": temp}
                    )
                    tracer.set_val(j, tracer.array[j - gap], line_number=8, vars_state={"gap": gap, "j": j})
                    j -= gap
                else:
                    break

            tracer.set_val(j, temp, line_number=10, desc=f"Placed temp ({temp}) at index {j}.", vars_state={"gap": gap, "j": j, "temp": temp})

        gap //= 2

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Shell Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_cocktail_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    n = len(tracer.array)
    swapped = True
    start = 0
    end = n - 1
    sorted_set = set()

    # 1: def cocktail_sort(arr):
    # 2:     swapped = True
    # 3:     start = 0; end = len(arr) - 1
    # 4:     while swapped:
    # 5:         swapped = False
    # 6:         for i in range(start, end):
    # 7:             if arr[i] > arr[i + 1]: arr[i], arr[i + 1] = arr[i + 1], arr[i]; swapped = True
    # 8:         end -= 1
    # 9:         for i in range(end - 1, start - 1, -1):
    # 10:            if arr[i] > arr[i + 1]: arr[i], arr[i + 1] = arr[i + 1], arr[i]; swapped = True
    # 11:        start += 1

    while swapped:
        swapped = False
        # Forward pass (left to right)
        for i in range(start, end):
            vars_s = {"start": start, "end": end, "i": i, "direction": "right"}
            if tracer.compare(i, i + 1, line_number=7, sorted_indices=list(sorted_set), vars_state=vars_s):
                tracer.swap(i, i + 1, line_number=7, sorted_indices=list(sorted_set), vars_state=vars_s)
                swapped = True

        if not swapped:
            break

        sorted_set.add(end)
        end -= 1
        swapped = False

        # Backward pass (right to left)
        for i in range(end - 1, start - 1, -1):
            vars_s = {"start": start, "end": end, "i": i, "direction": "left"}
            if tracer.compare(i, i + 1, line_number=10, sorted_indices=list(sorted_set), vars_state=vars_s):
                tracer.swap(i, i + 1, line_number=10, sorted_indices=list(sorted_set), vars_state=vars_s)
                swapped = True

        sorted_set.add(start)
        start += 1

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Cocktail Shaker Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


def trace_radix_sort(arr: List[int]) -> Dict[str, Any]:
    tracer = SortingTracer(arr)
    if not tracer.array:
        return {"steps": tracer.steps, "metrics": {"comparisons": 0, "swaps": 0, "accesses": 0}}
        
    n = len(tracer.array)
    max_val = max(tracer.array)
    exp = 1

    # 1: def radix_sort(arr):
    # 2:     max_val = max(arr)
    # 3:     exp = 1
    # 4:     while max_val // exp > 0:
    # 5:         counting_sort_by_digit(arr, exp)
    # 6:         exp *= 10

    while max_val // exp > 0:
        tracer.add_step(
            line_number=4,
            description=f"Sorting by digit place exp = {exp} (1s, 10s, 100s...).",
            vars_state={"exp": exp, "max_val": max_val}
        )
        
        output = [0] * n
        count = [0] * 10

        for i in range(n):
            digit = (tracer.array[i] // exp) % 10
            count[digit] += 1
            tracer.add_step(
                comparing=[i],
                line_number=5,
                description=f"Element arr[{i}] ({tracer.array[i]}) has digit '{digit}' at place {exp}.",
                vars_state={"exp": exp, "digit": digit, "element": tracer.array[i]}
            )

        for i in range(1, 10):
            count[i] += count[i - 1]

        for i in range(n - 1, -1, -1):
            digit = (tracer.array[i] // exp) % 10
            output[count[digit] - 1] = tracer.array[i]
            count[digit] -= 1

        for i in range(n):
            tracer.set_val(i, output[i], line_number=5, desc=f"Updated arr[{i}] = {output[i]} after sorting by digit place {exp}.")

        exp *= 10

    all_sorted = list(range(n))
    tracer.add_step(
        sorted_indices=all_sorted,
        line_number=1,
        description="Radix Sort completed successfully!",
        vars_state={"total_comparisons": tracer.comparisons, "total_swaps": tracer.swaps}
    )
    return {"steps": tracer.steps, "metrics": {"comparisons": tracer.comparisons, "swaps": tracer.swaps, "accesses": tracer.array_accesses}}


# Map of available algorithm functions
ALGORITHM_MAP = {
    "bubble_sort": trace_bubble_sort,
    "selection_sort": trace_selection_sort,
    "insertion_sort": trace_insertion_sort,
    "merge_sort": trace_merge_sort,
    "quick_sort": trace_quick_sort,
    "heap_sort": trace_heap_sort,
    "shell_sort": trace_shell_sort,
    "cocktail_sort": trace_cocktail_sort,
    "radix_sort": trace_radix_sort,
}
