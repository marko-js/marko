// template.marko
_shells({
	a0: "a0; ; ",
	a: "a; D%;<main><!></main>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_html(`<main${_attr_class(input.title, $scope0_id, "a", $scope0_reason, 0)}>`);
	_dynamic_tag($scope0_id, "b", globalThis.__PATCH_TAG_NAME__, {}, 2, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(_text_mark($scope1_id, "a", input.title, $wg__input_title * 2, $scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: $wi__input_title && _scope_with_id($scope0_id) }), $cg__input_title && "a1", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ e: input.title }] : []), 0, 0, 0, 0, 0, void 0, 0, 0, "a0");
	_html(`</main>${_el_mark($scope0_id, "a", $wg__input_title)}`);
	_scope($scope0_id, { f: $wi__input_title && $input_title__closures }) || _filled_guard($scope0_reason, 0) && _client_branch_if("a0", $scope0_id) && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a2", "e");
}, 1);
