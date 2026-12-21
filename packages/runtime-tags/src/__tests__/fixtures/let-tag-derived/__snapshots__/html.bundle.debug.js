// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let b = input.a * 2;
	_html(`<button>Increment</button>${_el_mark($scope0_id, "#button/0")}${_text_mark($scope0_id, "#text/1", input.a, _write_guard($scope0_reason, 0))} ${_text_mark($scope0_id, "#text/2", b, 2)}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { b }, "__tests__/template.marko", 0, { b: "2:6" });
}, 1);
