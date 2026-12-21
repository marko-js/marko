// outer.marko
_shells({ a: "a;D%;<section><!></section>" });
var outer_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
_shells({
	b0: "b0;b%;body <!>",
	b: "b;b%;<!><!><!>"
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_x = _client_guard($scope0_reason, 2), $wg__input_x = _write_guard($scope0_reason, 2), $ui__input_wrap = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_x__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.wrap ? outer_default : "div", {}, 2, _content_resume("b0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`body ${_text_mark($scope1_id, "a", input.x, $wg__input_x * 2, $scope0_reason, 2)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b1", $cg__input_x);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_x__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_x && "b1", $wg__input_x);
		$wg__input_x || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.x) && _patch_subscribers($scope0_id, "b2", "e"), { e: input.x })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_wrap || _unfilled_if($scope0_reason, 2)) && input.x,
		f: _write_if($scope0_reason, 2) && $input_x__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_wrap && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "b2", "e");
}, 1);
