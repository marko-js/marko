// template.marko
_shells({ a: "a !a1; b%;<button>add</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$global();
	let count = 0;
	const text = input.label + count;
	let open = true;
	_html(`<button>add</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_script($scope1_id, "a0", 0);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", $fg__input_label && "e");
	_patch_let($scope0_id, "a3", count);
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		e: input.label,
		f: count,
		h: text
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
