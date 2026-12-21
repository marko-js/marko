// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Wrap = { content: _content("__tests__/template.marko/content#1", ({ "aChange": $aChange, a }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<input${_attr_input_value($scope1_id, "#input/0", a, $aChange)}>${_el_mark($scope1_id, "#input/0")}<input${_attr_input_value($scope1_id, "#input/1", a, $aChange)}>${_el_mark($scope1_id, "#input/1")}<input${_attr_input_value($scope1_id, "#input/2", a, $aChange)}>${_el_mark($scope1_id, "#input/2")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, {
			$aChange,
			a
		}, "__tests__/template.marko", "1:2", {
			$aChange: 0,
			a: "1:16",
			"ControlledHandler:#input/0": ["valueChange"],
			"ControlledHandler:#input/1": ["valueChange"],
			"ControlledHandler:#input/2": ["valueChange"]
		});
	}, $scope0_id) };
	let n = 1;
	_html(`<button>inc ${_text_mark($scope0_id, "#text/1", n, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(10);
	const $childScope = _peek_scope_id();
	Wrap.content({ a: "z" + n });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		n,
		"#childScope/2": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "6:6" });
}, 1);
