// template.marko
_shells({
	a2: "a2;D ;<i> </i>",
	a0: "a0;D ;<b> </b>",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_text = _client_guard($scope0_reason, 4), $wg__input_text = _write_guard($scope0_reason, 4), $wi__input_text__OR__input_tag__OR__input_long = _write_if($scope0_reason, 3), $ui__input_text__OR__input_tag__OR__input_long = _unfilled_if($scope0_reason, 3), $fg__input_text = _filled_guard($scope0_reason, 4), $fg__input_tag = _filled_guard($scope0_reason, 5), $fg__input_long = _filled_guard($scope0_reason, 6), $wi__input_text = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_text__closures = /* @__PURE__ */ new Set();
	const Short = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.text, $wg__input_text, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_text);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_text__closures, _scope($scope1_id, { _: $wi__input_text__OR__input_tag__OR__input_long && _scope_with_id($scope0_id) }), $cg__input_text && "a1", $wg__input_text);
		$wg__input_text || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xd", input.text) && _patch_subscribers($scope0_id, "a5", "d"), { d: input.text })]) };
	const Long = { content: _content_resume("a2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html(`<i>${_text_mark($scope2_id, "a", input.text, $wg__input_text, $scope0_reason, 4)}</i>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_text);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_text__closures, _scope($scope2_id, {
			_: $wi__input_text__OR__input_tag__OR__input_long && _scope_with_id($scope0_id),
			Cj: $wi__input_text && 1
		}), $cg__input_text && "a3", $wg__input_text);
		$wg__input_text || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xd", input.text) && _patch_subscribers($scope0_id, "a5", "d"), { d: input.text })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.tag, { content: input.long ? Long : input.text && Short }, 1, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3, 0, 5);
	$ui__input_text__OR__input_tag__OR__input_long && _patch_write($scope0_id, "wg", Short, 1);
	$ui__input_text__OR__input_tag__OR__input_long && _patch_write($scope0_id, "wh", Long, 1);
	_patch_render($scope0_id, "a4", (($fg__input_text ? " d" : "") + ($fg__input_tag ? " e" : "") + ($fg__input_long ? " f" : "")).slice(1), $scope0_reason, 3);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_text__OR__input_tag__OR__input_long || _unfilled_if($scope0_reason, 4)) && input.text,
		e: _write_if($scope0_reason, 1) && $ui__input_text__OR__input_tag__OR__input_long && input.tag,
		f: _write_if($scope0_reason, 0) && $ui__input_text__OR__input_tag__OR__input_long && input.long,
		g: $ui__input_text__OR__input_tag__OR__input_long && Short,
		h: $ui__input_text__OR__input_tag__OR__input_long && Long,
		j: $wi__input_text && $input_text__closures
	}) || ($fg__input_text && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.text, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a5", "d"), $fg__input_tag && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.tag, !_server_guard($scope0_reason, 5)), $fg__input_long && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.long, !_server_guard($scope0_reason, 6)));
}, 1);
