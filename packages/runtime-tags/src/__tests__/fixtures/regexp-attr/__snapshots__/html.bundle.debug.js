// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let source = "^a+$";
	const pattern = new RegExp(source);
	_html(`<input${_attr("pattern", pattern)}>${_el_mark($scope0_id, "#input/0")}<button>strict</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
