// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let id = 1;
	const title = "Post " + id;
	_html(`<button>next</button>${_el_mark($scope0_id, "#button/0")}<h1>${_text_mark($scope0_id, "#text/1", title)}</h1><textarea>${_textarea_value(title)}</textarea>${_el_mark($scope0_id, "#textarea/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { id }, "__tests__/template.marko", 0, { id: "1:6" });
}, 1);
