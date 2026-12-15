// child.marko
_shells({ a: "a !a0; bD ;<a href=/next>next</a><p> </p>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let status = input.status;
	_html(`<a href=/next>next</a>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", status)}</p>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", status, 1, $scope0_reason, 0);
	_scope($scope0_id, { f: status });
});

// template.marko
withLoadAssets(() => child_default, "a", flush, "_a");
_shells({ b: "b !b1; b%;<button>open</button><!><!>" });
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_status = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b1");
	$fg__input_status && _patch_render($scope0_id, "b0", "e");
	_patch_let($scope0_id, "b2", open);
	_scope($scope0_id, { e: input.status }) || $fg__input_status && _patch_write($scope0_id, "xe", input.status, !_server_guard($scope0_reason, 0));
}, 1);
