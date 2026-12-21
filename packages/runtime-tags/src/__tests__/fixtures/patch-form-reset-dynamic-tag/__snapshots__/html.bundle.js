// template.marko
_shells({
	a0: "a0; ;<input name=plain>",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_plain = _client_guard($scope0_reason, 2), $wg__input_plain = _write_guard($scope0_reason, 2), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_plain__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.as || "form", {
		method: "POST",
		action: "/save"
	}, 1, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<input${_attr_input_value($scope1_id, "a", input.plain, 0, 1, $scope0_reason, 2)} name=plain>${_el_mark($scope1_id, "a", $wg__input_plain)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_plain);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_plain__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_plain && "a1", $wg__input_plain);
		$wg__input_plain || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.plain) && _patch_subscribers($scope0_id, "a2", "e"), { e: input.plain })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.plain,
		f: _write_if($scope0_reason, 2) && $input_plain__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "xe", input.plain, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a2", "e");
}, 1);
