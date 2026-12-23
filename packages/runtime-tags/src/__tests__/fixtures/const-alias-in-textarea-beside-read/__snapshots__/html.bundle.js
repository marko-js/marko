// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let id = 1;
	const title = "Post 1";
	_html(`<button>next</button>${_el_mark($scope0_id, "a")}<h1>${_text_mark($scope0_id, "b", title)}</h1><textarea>${_textarea_value(title)}</textarea>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: id });
}, 1);
