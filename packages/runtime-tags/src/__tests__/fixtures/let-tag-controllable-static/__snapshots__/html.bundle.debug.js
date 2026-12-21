// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	let y = x;
	_html(`<button>${_text_mark($scope0_id, "#text/1", x)}|${_text_mark($scope0_id, "#text/2", y, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		y,
		"TagVariableChange:y": _resume_scoped(function(newValue) {
			x = newValue + 1;
		}, "__tests__/template.marko/fn/$valueChange#0", $scope0_id) || void 0
	}, "__tests__/template.marko", 0, {
		y: "2:6",
		"TagVariableChange:y": ["yChange", "2:6"]
	});
}, 1);
