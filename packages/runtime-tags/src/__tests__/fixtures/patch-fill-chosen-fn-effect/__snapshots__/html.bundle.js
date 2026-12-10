// template.marko
_shells({ a: "a !a4;b bD%b ;<pre id=log></pre><div id=d></div><main><!><button>+</button></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_upper = _unfilled_if($scope0_reason, 0), $fg__input_upper = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const fa = _resume_scoped(() => "a:" + ((el) => el())(_el_read_error).id, "a0", $scope0_id);
	const fb = _resume_scoped(() => "b:" + ((el) => el())(_el_read_error).id, "a1", $scope0_id);
	const pick = input.upper ? fa : fb;
	let open = false;
	_html(`<pre id=log></pre><div id=d></div>${_el_mark($scope0_id, "a")}<main>`);
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a3", 1, $fg__input_upper);
	_script($scope0_id, "a4");
	$ui__input_upper && _patch_write($scope0_id, "wg", fa, 1);
	$ui__input_upper && _patch_write($scope0_id, "wh", fb, 1);
	$fg__input_upper && _patch_render($scope0_id, "a2", "j");
	_patch_render($scope0_id, "a5", 0, $scope0_reason, 0);
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		g: $ui__input_upper && fa,
		h: $ui__input_upper && fb,
		j: pick,
		k: open
	}) || $fg__input_upper && _patch_write($scope0_id, "xj", pick, !_server_guard($scope0_reason, 0));
}, 1);
