export type ToggleValue = string | boolean | number;

export type ToggleState = {
	values: ToggleValue[];
	currentIndex: number;
};

type ToggleAction =
	| {
			type: "TOGGLE";
	  }
	| {
			type: "SET";
			value: ToggleValue;
	  };

export type ToggleReducer = (
	state: ToggleState,
	action: ToggleAction,
) => ToggleState;

export type UseToggle = (
	defaultValues?: ToggleValue[],
) => [value: ToggleValue, toggle: (newValue?: ToggleValue) => void];
