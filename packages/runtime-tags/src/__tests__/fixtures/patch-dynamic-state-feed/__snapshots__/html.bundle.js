// template.marko
_shells({ a: "a !a0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let active = false;
	_html("<main>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? card_a_default : null, { label: active });
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_on && "e");
	_patch_let($scope0_id, "a2", active);
	_scope($scope0_id, {
		e: input.on,
		f: active
	}) || $fg__input_on && _patch_write($scope0_id, "xe", input.on, !_server_guard($scope0_reason, 0));
}, 1);
