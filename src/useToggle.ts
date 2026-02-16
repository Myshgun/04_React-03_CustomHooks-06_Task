import { useReducer } from "react";
import type {
	ToggleReducer,
	ToggleState,
	ToggleValue,
	UseToggle,
} from "./types";

const toggleReducer: ToggleReducer = (state, action) => {
	switch (action.type) {
		case "TOGGLE":
			return {
				...state,
				currentIndex: (state.currentIndex + 1) % state.values.length,
			};
		case "SET": {
			const newIndex = state.values.indexOf(action.value);
			if (newIndex === -1) return state;
			return {
				...state,
				currentIndex: newIndex,
			};
		}
		default:
			return state;
	}
};

export const useToggle: UseToggle = (defaultValues) => {
	const isBooleanMode = !defaultValues || defaultValues.length === 0;

	const initialState: ToggleState = isBooleanMode
		? {
				values: [true, false],
				currentIndex: 0,
			}
		: {
				values: defaultValues,
				currentIndex: 0,
			};

	const [state, dispatch] = useReducer(toggleReducer, initialState);

	const toggle = (newValue?: ToggleValue) => {
		if (newValue !== undefined) {
			dispatch({ type: "SET", value: newValue });
		} else {
			dispatch({ type: "TOGGLE" });
		}
	};

	return [state.values[state.currentIndex], toggle];
};
