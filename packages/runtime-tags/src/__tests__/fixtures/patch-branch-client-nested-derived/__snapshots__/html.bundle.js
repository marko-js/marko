// template.marko
_shells({ a: "a !a2;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 0);
	_client_guard($scope0_reason, 0);
	const $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $label__closures = /* @__PURE__ */ new Set();
	let open = false;
	const label = "t:" + input.title;
	const show = input.title !== "hide";
	_html("<main>");
	_if(() => {}, $scope0_id, "a");
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a2");
	$fg__input_title && _patch_render($scope0_id, "a1", "h");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		f: open,
		g: label,
		h: show,
		i: $wi__input_title && $label__closures
	}) || ($fg__input_title && _patch_write($scope0_id, "xg", label, !$sg__input_title) && _patch_subscribers($scope0_id, "a3", "g"), $fg__input_title && _patch_write($scope0_id, "xh", show, !$sg__input_title));
}, 1);
