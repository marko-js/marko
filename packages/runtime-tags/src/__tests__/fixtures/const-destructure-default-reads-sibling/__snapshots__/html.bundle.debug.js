// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = { a: 1 };
	const b = void 0 !== value.b ? value.b : value.a;
	_html(`<p>${_text_mark($scope0_id, "#text/0", value.a)} ${_text_mark($scope0_id, "#text/1", b, 2)}</p><button class=both>both</button>${_el_mark($scope0_id, "#button/2")}<button class=a>a</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
