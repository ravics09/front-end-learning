import { useDispatch } from "react-redux";
import { addToast } from "./toastSlice";

/**
 * Any component, anywhere in the tree, can fire a toast just by dispatching —
 * no prop drilling, no context wiring, because the queue lives in the store.
 */
export default function DemoUsage() {
  const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => dispatch(addToast({ message: "Saved!", type: "success" }))}>
        Save
      </button>
      <button onClick={() => dispatch(addToast({ message: "Something failed", type: "error" }))}>
        Trigger error
      </button>
    </div>
  );
}
