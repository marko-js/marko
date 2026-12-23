// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const actions = { add: _resume_scoped(function(by) {
		count += by;
	}, "__tests__/template.marko/fn/$actions#0", $scope0_id) };
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		count,
		add: actions.add
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		add: "8:10"
	});
	_debug_assert_hoist(actions.add);
}, 1);
