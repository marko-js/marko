// template.marko
_shells({ a: "a !a2; b%;<button>add</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$global();
	let count = 2;
	_html(`<button>add</button>${_el_mark($scope0_id, "a")}`);
	_for_until(count, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "a0", 0, _filled_guard($scope0_reason, 0));
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a1");
		_scope($scope1_id, { M: i });
	}, 0, $scope0_id, "b");
	_script($scope0_id, "a2");
	$fg__input_label && _patch_render($scope0_id, "a1", "e");
	_patch_let($scope0_id, "a3", count);
	_scope($scope0_id, {
		e: input.label,
		f: count
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
