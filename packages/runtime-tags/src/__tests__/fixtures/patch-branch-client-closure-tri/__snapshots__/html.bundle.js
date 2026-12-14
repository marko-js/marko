// template.marko
_shells({ a: "a !a4;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 0);
	const $wi__input_title = _write_if($scope0_reason, 0);
	_client_guard($scope0_reason, 0);
	const $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	const $open__closures = /* @__PURE__ */ new Set();
	let open = false;
	_html("<main>");
	_if(() => {}, $scope0_id, "a");
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a4");
	$fg__input_title && _patch_render($scope0_id, "a3", "e");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		e: input.title,
		f: open,
		g: $wi__input_title && $input_title__closures,
		h: $open__closures
	}) || $fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
