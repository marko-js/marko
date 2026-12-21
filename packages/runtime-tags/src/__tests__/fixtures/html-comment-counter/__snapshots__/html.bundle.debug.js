// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<div><button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}<!--${_escape_comment(count)} + ${_escape_comment(count)} = ${_escape_comment(count + count)}-->${_el_mark($scope0_id, "#comment/2")}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "2:8" });
}, 1);
