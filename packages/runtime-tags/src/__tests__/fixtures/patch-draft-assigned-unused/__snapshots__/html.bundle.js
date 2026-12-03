// template.marko
_shells({ a: "a !;D ;<p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let d = input.x;
	_html(`<p>${_text_mark($scope0_id, "a", d)}</p>`);
	_patch_let($scope0_id, "a0", d, 1, $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
