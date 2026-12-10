// template.marko
const $row_content__walks = "D%c%l";
const $row_content__template = "<li><!>: <!></li>";
_shells({
	a: "a; ;<ul></ul>",
	a2: `a2 >a> >b>;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($row_content__walks, $row_content__walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($row_content__template, $row_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_suffix = _client_guard($scope0_reason, 1), $wg__input_suffix = _write_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_suffix__closures = /* @__PURE__ */ new Set();
	const row = { content: _content("a0", (label) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<li>${_text_mark($scope1_id, "a", label, 0, $scope1_reason, 0)}: ${_text_mark($scope1_id, "b", input.suffix, $wg__input_suffix * 2, $scope0_reason, 1)}</li>`);
		$cg__input_suffix && _patch_render($scope1_id, "a1");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_suffix__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_suffix && "a1", $wg__input_suffix);
		$wg__input_suffix || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<ul>");
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope2_id, "a", 0, 0, $scope0_id);
			row.content("a");
			_patch_child_end($childScope, $scope0_id);
			_set_scope_reason(0);
			const $childScope2 = _peek_scope_id($scope2_id, "b", 1, 0, $scope0_id);
			row.content("b");
			_patch_child_end($childScope2, $scope0_id);
			_scope($scope2_id, {
				_: $wi__input_show && _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["a2"], $scope0_reason, 2);
	_html(`</ul>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	_scope($scope0_id, {
		d: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.suffix,
		f: _write_if($scope0_reason, 1) && $input_suffix__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_show && _patch_write($scope0_id, "xd", input.suffix, !_server_guard($scope0_reason, 1)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "a3", "d");
}, 1);
