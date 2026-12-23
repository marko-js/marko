// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const actions = { add: _resume_scoped(function(by) {
		count += by;
	}, "a0", $scope0_id) };
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		c: count,
		e: actions.add
	});
}, 1);
