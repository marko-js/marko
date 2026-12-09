// template.marko
_shells({ a: "a !a3; b%bD ;<button>open</button><!><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_plain = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = false;
	let text = input.text;
	_html(`<button>open</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<p>${_text_mark($scope0_id, "c", text)}</p>`);
	_script($scope0_id, "a3");
	$fg__input_plain && _patch_render($scope0_id, "a2", "g");
	_patch_let($scope0_id, "a4", open);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a5", text);
	_scope($scope0_id, {
		g: input.plain,
		i: text
	}) || $fg__input_plain && _patch_write($scope0_id, "xg", input.plain, !_server_guard($scope0_reason, 1));
}, 1);
