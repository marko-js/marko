// template.marko
_shells({ a: "a !a1; bD ;<button>t</button><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let n = 0;
	const x = $global$1.brand + n;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", x + input.label)}</p>`);
	_fill_global_subscribe("a0", $scope0_id, 1);
	_script($scope0_id, "a1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", $fg__input_label && "e");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		e: input.label,
		f: n,
		h: _write_if($scope0_reason, 0) && x
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
