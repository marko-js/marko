// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = 1;
	let yChange = _resume_scoped(function(newValue) {
		x = newValue + 1;
	}, "__tests__/template.marko/fn/$yChange#0", $scope0_id);
	let y = x;
	let z = void 0;
	_html(`<button id=inc>${_text_mark($scope0_id, "#text/1", x)}|${_text_mark($scope0_id, "#text/2", y, 2)}|${_text_mark($scope0_id, "#text/3", z, 2)}</button>${_el_mark($scope0_id, "#button/0")}<button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		x,
		yChange,
		y,
		"TagVariableChange:y": yChange || void 0
	}, "__tests__/template.marko", 0, {
		x: "1:6",
		yChange: "2:6",
		y: "3:6",
		"TagVariableChange:y": ["yChange", "3:6"]
	});
}, 1);
