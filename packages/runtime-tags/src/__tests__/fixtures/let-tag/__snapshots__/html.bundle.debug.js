// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	let y = 1;
	_html(`<button>${_text_mark($scope0_id, "#text/1", x)}</button>${_el_mark($scope0_id, "#button/0")}${_text_mark($scope0_id, "#text/2", y)}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		x,
		y,
		"TagVariableChange:y": false || void 0
	}, "__tests__/template.marko", 0, {
		x: "1:6",
		y: "2:6",
		"TagVariableChange:y": ["yChange", "2:6"]
	});
}, 1);
