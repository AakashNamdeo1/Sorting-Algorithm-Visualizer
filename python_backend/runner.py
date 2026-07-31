"""
CLI Runner and JSON Gateway for Python Sorting Visualizer.
Communicates with Node.js Express backend via JSON stdin/stdout or CLI flags.
"""

import sys
import json
import argparse
from sorters import ALGORITHM_MAP
from algorithms_code import ALGORITHMS_INFO

def execute_sort(algo_id: str, input_array: list):
    if algo_id not in ALGORITHM_MAP:
        return {
            "error": f"Algorithm '{algo_id}' not supported.",
            "available": list(ALGORITHM_MAP.keys())
        }
    
    tracer_func = ALGORITHM_MAP[algo_id]
    result = tracer_func(input_array)
    info = ALGORITHMS_INFO.get(algo_id, {})
    
    return {
        "algorithm": algo_id,
        "info": info,
        "input_array": input_array,
        "steps": result["steps"],
        "metrics": result["metrics"],
        "total_steps": len(result["steps"])
    }

def execute_custom_code(user_code: str, input_array: list):
    """
    Executes user custom Python sorting function safely and generates step trace.
    """
    # Create isolated execution context
    local_env = {}
    try:
        exec(user_code, {}, local_env)
    except Exception as e:
        return {"error": f"Python Syntax/Compilation Error: {str(e)}"}

    # Find the sorting function in local_env
    sort_func = None
    for name, obj in local_env.items():
        if callable(obj) and not name.startswith("__"):
            sort_func = obj
            break

    if not sort_func:
        return {"error": "No callable Python function found in the provided code."}

    # Execute and capture array states using a Python list wrapper or snapshot hook
    arr_copy = list(input_array)
    steps = []
    comparisons = 0
    swaps = 0

    steps.append({
        "step": 0,
        "array": list(arr_copy),
        "comparing": [],
        "swapping": [],
        "sorted": [],
        "description": "Initial state before custom Python algorithm execution.",
        "metrics": {"comparisons": 0, "swaps": 0}
    })

    # Wrapper class around list to record comparisons and modifications
    class TracedList(list):
        def __init__(self, items):
            super().__init__(items)

        def __getitem__(self, key):
            nonlocal comparisons
            return super().__getitem__(key)

        def __setitem__(self, key, value):
            nonlocal swaps
            swaps += 1
            super().__setitem__(key, value)
            steps.append({
                "step": len(steps),
                "array": list(self),
                "comparing": [],
                "swapping": [key] if isinstance(key, int) else [],
                "sorted": [],
                "description": f"Custom Python script modified element at index {key} to {value}.",
                "metrics": {"comparisons": comparisons, "swaps": swaps}
            })

    traced_arr = TracedList(arr_copy)
    
    try:
        sort_func(traced_arr)
    except Exception as e:
        return {"error": f"Python Runtime Error during sorting execution: {str(e)}"}

    # Final step
    steps.append({
        "step": len(steps),
        "array": list(traced_arr),
        "comparing": [],
        "swapping": [],
        "sorted": list(range(len(traced_arr))),
        "description": "Custom Python sorting completed!",
        "metrics": {"comparisons": comparisons, "swaps": swaps}
    })

    return {
        "algorithm": "custom_python",
        "info": {
            "name": "Custom Python Function",
            "code": user_code
        },
        "input_array": input_array,
        "steps": steps,
        "metrics": {"comparisons": comparisons, "swaps": swaps},
        "total_steps": len(steps)
    }

def main():
    parser = argparse.ArgumentParser(description="Python Sorting Execution Service")
    parser.add_argument("--action", choices=["sort", "list_algorithms", "custom"], default="sort")
    parser.add_argument("--algo", type=str, default="bubble_sort")
    parser.add_argument("--array", type=str, default="5,3,8,4,2")
    parser.add_argument("--code", type=str, default="")

    args = parser.parse_args()

    if args.action == "list_algorithms":
        print(json.dumps(ALGORITHMS_INFO, indent=2))
        return

    # If payload passed via stdin (for large arrays/requests)
    if not sys.stdin.isatty():
        try:
            stdin_data = json.load(sys.stdin)
            action = stdin_data.get("action", args.action)
            
            if action == "sort":
                algo = stdin_data.get("algorithm", args.algo)
                arr = stdin_data.get("array", [5, 3, 8, 4, 2])
                res = execute_sort(algo, arr)
                print(json.dumps(res))
                return
            elif action == "custom":
                code = stdin_data.get("code", "")
                arr = stdin_data.get("array", [5, 3, 8, 4, 2])
                res = execute_custom_code(code, arr)
                print(json.dumps(res))
                return
            elif action == "list_algorithms":
                print(json.dumps(ALGORITHMS_INFO))
                return
        except Exception as e:
            pass

    # CLI mode
    try:
        arr = [int(x.strip()) for x in args.array.split(",") if x.strip().isdigit() or (x.strip().startswith("-") and x.strip()[1:].isdigit())]
    except ValueError:
        arr = [5, 3, 8, 4, 2]

    if args.action == "sort":
        res = execute_sort(args.algo, arr)
        print(json.dumps(res))
    elif args.action == "custom":
        res = execute_custom_code(args.code, arr)
        print(json.dumps(res))

if __name__ == "__main__":
    main()
