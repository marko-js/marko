// template.marko
_shells({ a: "a !a4; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const loud = $global$1.brand + "!";
			_fill_global_subscribe("a2", $scope1_id);
			_script($scope1_id, "a1", 0, _filled_guard($scope0_reason, 0));
			_script($scope1_id, "a0", 0);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, { b: loud });
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a4");
	$fg__input_label && _patch_render($scope0_id, "a3", "e");
	_patch_let($scope0_id, "a5", open);
	_scope($scope0_id, {
		e: input.label,
		f: open
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
