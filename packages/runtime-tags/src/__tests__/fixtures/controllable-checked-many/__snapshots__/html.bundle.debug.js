// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let states = [
		false,
		false,
		false
	];
	_for_of(states, (state, i) => {
		const $scope1_id = _scope_id();
		let checked = state;
		_html(`<input${_attr_input_checked($scope1_id, "#input/0", checked, _resume_scoped((_new_checked) => checked = _new_checked, "__tests__/template.marko/fn/$checkedChange#1", $scope1_id))} type=checkbox>${_el_mark($scope1_id, "#input/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, {
			"#LoopKey": i,
			"TagVariableChange:checked": _resume_scoped(function(value) {
				if (i === undefined) {
					throw new Error("LoopKey is undefined");
				}
				const newStates = [...states];
				newStates[i] = value;
				states = newStates;
			}, "__tests__/template.marko/fn/$valueChange#0", $scope1_id) || void 0
		}, "__tests__/template.marko", "2:2", {
			"#LoopKey": "2:13",
			"TagVariableChange:checked": ["checkedChange", "3:8"],
			"ControlledHandler:#input/0": ["checkedChange"]
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<div>${_text_mark($scope0_id, "#text/1", states.join(","))}</div>`);
	_scope($scope0_id, { states }, "__tests__/template.marko", 0, { states: "1:6" });
}, 1);
