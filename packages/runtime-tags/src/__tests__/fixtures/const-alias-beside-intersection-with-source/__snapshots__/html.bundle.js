// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}<b>${_text_mark($scope0_id, "b", 2)}</b><p>${_text_mark($scope0_id, "c", "2 for 1")}</p>`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: count });
}, 1);
