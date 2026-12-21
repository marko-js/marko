// template.marko
function createWrapper(a) {
	return { a };
}
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const { a, a: b } = createWrapper(count);
	_html(`<button>${_text_mark($scope0_id, "#text/1", a)} ${_text_mark($scope0_id, "#text/2", b, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "5:6" });
}, 1);
