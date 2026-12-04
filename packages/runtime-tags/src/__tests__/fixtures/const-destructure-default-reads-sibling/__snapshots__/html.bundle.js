// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = { a: 1 };
	const b = void 0 !== value.b ? value.b : value.a;
	_html(`<p>${_text_mark($scope0_id, "a", value.a)} ${_text_mark($scope0_id, "b", b, 2)}</p><button class=both>both</button>${_el_mark($scope0_id, "c")}<button class=a>a</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
