// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/2", input.name + $global$1.suffix, _write_guard($scope0_reason, 0))}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
