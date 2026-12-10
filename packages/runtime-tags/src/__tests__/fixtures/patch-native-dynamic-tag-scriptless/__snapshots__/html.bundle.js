// template.marko
_shells({
	a0: "a0; ; ",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_on__OR__input_label = _unfilled_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? "section" : "article", { class: input.label }, 1, _content("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", input.label, $wg__input_label * 2, $scope0_reason, 2));
		$cg__input_label && _patch_render($scope1_id, "a1");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!$cg__input_on || !$cg__input_label) && _patch_render($scope0_id, "a3", (($fg__input_on ? " d" : "") + ($fg__input_label ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: $wi__input_label && $ui__input_on__OR__input_label && input.on,
		e: _write_if($scope0_reason, 1) && ($ui__input_on__OR__input_label || $ui__input_label) && input.label,
		g: $wi__input_label && $input_label__closures
	}) || ($fg__input_on && $ui__input_label && _patch_write($scope0_id, "xd", input.on, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && $cg__input_on && _patch_subscribers($scope0_id, "a2", "e"));
}, 1);
