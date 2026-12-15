// template.marko
_shells({ a: "a !a0; b bD ;<a href=/next class=stay>stay</a><a href=/next class=go>go</a><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let page = input.page;
	_html(`<a href=/next class=stay>stay</a>${_el_mark($scope0_id, "a")}<a href=/next class=go>go</a>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", page)}</p>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", page, 1, $scope0_reason, 0);
	_scope($scope0_id, { g: page });
}, 1);
