// template.marko
_shells({ a: "a !a0; D ;<a href=/next> </a>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	_html(`<a href=/next>${_text_mark($scope0_id, "b", page)}</a>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", page, 1, $scope0_reason, 0);
	_scope($scope0_id, { f: page });
}, 1);
