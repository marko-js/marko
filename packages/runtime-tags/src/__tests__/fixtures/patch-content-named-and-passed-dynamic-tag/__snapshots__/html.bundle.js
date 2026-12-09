// template.marko
_shells({
	a0: "a0;D ;<b> </b>",
	a: "a;b%b%;<!><!><!><!>",
	a3: "a3;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_label = _write_guard($scope0_reason, 3), $ui__input_wrap__OR__input_tag__OR__input_named = _unfilled_if($scope0_reason, 1), $ui__input_tag = _unfilled_if($scope0_reason, 5), $cg__input_wrap__OR__input_tag__OR__input_named = _client_guard($scope0_reason, 1), $ui__input_wrap = _unfilled_if($scope0_reason, 4), $fg__input_tag = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Inner = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ e: input.label }] : []) };
	_if(() => {
		if (input.wrap) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "a", _client_renders($scope0_reason, 5) ? 0 : input.tag, { content: Inner }, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5, 0, void 0, 0, 0, "a0");
			!$cg__input_wrap__OR__input_tag__OR__input_named && _unfilled_if() && _patch_write($scope0_id, "wi", Inner);
			_client_guard($scope0_reason, 5) && _patch_render($scope2_id, "a2");
			_write_if($scope0_reason, 0) && _scope($scope2_id, { _: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["a3"], $scope0_reason, 4);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 6) ? 0 : input.named && Inner, { x: 1 }, 9, 0, 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
	$ui__input_wrap__OR__input_tag__OR__input_named && _patch_write($scope0_id, "wi", Inner, 1);
	$fg__input_tag && _client_guard($scope0_reason, 4) && _patch_render($scope0_id, "a5", "g");
	_client_guard($scope0_reason, 6) && _patch_render($scope0_id, "a6");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_wrap__OR__input_tag__OR__input_named || _unfilled_if($scope0_reason, 3)) && input.label,
		g: _write_if($scope0_reason, 4) && ($ui__input_wrap || $ui__input_tag) && input.tag,
		i: ($ui__input_wrap__OR__input_tag__OR__input_named || $ui__input_tag || _unfilled_if($scope0_reason, 6)) && Inner,
		k: _write_if($scope0_reason, 3) && $input_label__closures
	}) || (_filled_guard($scope0_reason, 3) && (_client_branch_if("a0", $scope0_id) || $cg__input_wrap__OR__input_tag__OR__input_named || $ui__input_wrap__OR__input_tag__OR__input_named) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "a4", "e"), $fg__input_tag && $ui__input_wrap && _patch_write($scope0_id, "xg", input.tag, !_server_guard($scope0_reason, 5)));
}, 1);
