// tags/panel.marko
function len(data) {
	return data.label.length;
}
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", len(input.data), _write_guard($scope0_reason, 2))}</p>`);
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), _write_guard($scope0_reason, 1), 0, 0, 1);
	_write_if($scope0_reason, 1) && _scope($scope0_id, { input_data: input.data }, "__tests__/tags/panel.marko", 0, { input_data: ["input.data"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(10 | _write_guard($scope0_reason, 0) << 5);
		const $childScope = _peek_scope_id();
		panel_default({
			open,
			data: input.data
		});
		_subscribe($open__closures, _subscribe($wi__input_data && $input_data__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "3:2"), "__tests__/template.marko_1_input_data#0:4/subscribe", 0), "__tests__/template.marko_1_open#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		"ClosureScopes:input_data/6": $wi__input_data && $input_data__closures,
		"ClosureScopes:open/7": $open__closures
	}, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
