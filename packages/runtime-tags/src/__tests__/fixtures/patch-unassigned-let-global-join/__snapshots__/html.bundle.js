// template.marko
_shells({ a: "a !;D ;<p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let x = input.a;
	_html(`<p>${_text_mark($scope0_id, "a", x + $global$1.flag)}</p>`);
	_fill_global_subscribe("a0", $scope0_id, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", x);
	_scope($scope0_id, { e: x });
}, 1);
