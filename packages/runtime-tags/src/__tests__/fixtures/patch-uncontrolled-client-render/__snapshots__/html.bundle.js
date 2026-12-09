// template.marko
_shells({ a: "a !a0; b ;<button>more</button><input>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_q = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button>more</button>${_el_mark($scope0_id, "a")}<input${_attr_input_value($scope0_id, "b", input.q + n)}>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_q && "e");
	_patch_let($scope0_id, "a2", n);
	_scope($scope0_id, {
		e: input.q,
		f: n
	}) || $fg__input_q && _patch_write($scope0_id, "xe", input.q, !_server_guard($scope0_reason, 0));
}, 1);
