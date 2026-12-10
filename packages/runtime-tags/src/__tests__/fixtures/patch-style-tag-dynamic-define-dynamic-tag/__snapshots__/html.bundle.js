// template.marko
_shells({
	a1: "a1 Q=a; ;<style></style><div class=box>Hi</div>",
	a: "a;b%;<!><!><span>after</span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show__OR__input_color = _unfilled_if($scope0_reason, 0), $fg__input_show = _filled_guard($scope0_reason, 1), $fg__input_color = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const Box = { content: _content_resume("a1", ({ color }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`${_style_html(`${_escape_style_value(color, $scope1_id, "a", "--M_a0", 4, 0)};`)}${_el_mark($scope1_id, "a")}<div class=box>Hi</div>`);
		_scope($scope1_id, {});
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.show ? Box : null, { color: input.color }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("<span>after</span>");
	$ui__input_show__OR__input_color && _patch_write($scope0_id, "wf", Box, 1);
	_patch_render($scope0_id, "a2", (($fg__input_show ? " d" : "") + ($fg__input_color ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_show__OR__input_color && input.show,
		e: _write_if($scope0_reason, 1) && $ui__input_show__OR__input_color && input.color,
		f: $ui__input_show__OR__input_color && Box
	}) || ($fg__input_show && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.show, !_server_guard($scope0_reason, 1)), $fg__input_color && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.color, !_server_guard($scope0_reason, 2)));
}, 1);
