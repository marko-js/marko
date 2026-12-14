// template.marko
_shells({
	a0: "a0",
	a: "a !a2 a3 a4;D b b D ;<main><div></div><section></section><button> </button></main>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $ui__input_attrs = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let count = 0;
	const extra = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.title, $wg__input_title, $scope0_reason, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a1", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html(`<main><div${_attrs(input.attrs, "a", $scope0_id, "div", 0, $scope0_reason, 1)}>`);
	_attr_content("a", $scope0_id, extra, 0, 1, 0, 0);
	_html(`</div>${_el_mark($scope0_id, "a")}<section`);
	_attrs_content({
		...input.attrs,
		content: extra
	}, "b", $scope0_id, "section", 1, 1, 0, $scope0_reason, 1);
	_html(`</section>${_el_mark($scope0_id, "b")}<button>${_text_mark($scope0_id, "d", count)}</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_script($scope0_id, "a4");
	$ui__input_attrs && _patch_write($scope0_id, "wj", extra, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a6");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		g: input.title,
		i: count,
		j: $ui__input_attrs && extra,
		l: _write_if($scope0_reason, 0) && $input_title__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xg", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a5", "g");
}, 1);
