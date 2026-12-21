// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", x)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const $return = x;
	_script($scope0_id, "__tests__/tags/counter.marko/effect#1");
	_scope($scope0_id, {
		x,
		"#TagVariableChange": _resume_scoped((_new_x) => x = _new_x, "__tests__/tags/counter.marko/fn/$valueChange#0", $scope0_id) || void 0
	}, "__tests__/tags/counter.marko", 0, { x: "1:6" });
	return $return;
});

// template.marko
function getCounter() {
	return counter_default;
}
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $getCounter_scope = _peek_scope_id();
	let count = _dynamic_tag($scope0_id, "#text/0", getCounter(), {}, 0, 0, 1, 1);
	_var($scope0_id, "#scopeOffset/1", $getCounter_scope, "__tests__/template.marko/var/count#0", "#text/0");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<button class=reset>reset</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect#1");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/2", $wg__input_show, $wg__input_show, 0, 0, 1);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
