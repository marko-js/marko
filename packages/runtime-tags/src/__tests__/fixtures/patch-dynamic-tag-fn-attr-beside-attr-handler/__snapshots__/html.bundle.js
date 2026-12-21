// tags/child.marko
_shells({ b: "b !b0;D l b D ;<p> </p><button class=hold>hold</button><button class=cmp> </button>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let held = null;
	_html(`<p>${_text_mark($scope0_id, "a", input.y, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button class=hold>hold</button>${_el_mark($scope0_id, "b")}<button class=cmp>${_text_mark($scope0_id, "d", "-", 1, 0, 0)}</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", held);
	_scope($scope0_id, {
		h: input.fn,
		i: held
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.fn, !_server_guard($scope0_reason, 1));
});

// template.marko
_shells({ a: "a;b%;<!><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_x__OR__input_y = _unfilled_if($scope0_reason, 2), $fg__input_show = _filled_guard($scope0_reason, 3), $fg__input_x = _filled_guard($scope0_reason, 4), $fg__input_y = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	$fg__input_x && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 4));
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.show ? child_default : null, {
		fn: _bind_resume(function() {
			return "f:" + input.x;
		}, "a0", $scope0_id),
		y: input.y
	}, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "a1", (($fg__input_show ? " d" : "") + ($fg__input_x ? " e" : "") + ($fg__input_y ? " f" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_x__OR__input_y && input.show,
		e: input.x,
		f: _write_if($scope0_reason, 0) && $ui__input_show__OR__input_x__OR__input_y && input.y
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.show, !_server_guard($scope0_reason, 3)), $fg__input_y && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.y, !_server_guard($scope0_reason, 5)));
}, 1);
