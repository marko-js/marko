// template.marko
const $Wrap_content2__walks = "b%c";
const $Wrap_content2__template = "<!><!><!>";
_shells({
	a6: "a6",
	a: `a !;${((_w0) => `b/${_w0}&b`)($Wrap_content2__walks)};${((_w0) => `<!>${_w0}<!>`)($Wrap_content2__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_after = _updates_from($scope0_reason, 0), $cg__input_after = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_after__closures = /* @__PURE__ */ new Set();
	const Wrap = { content: _content("a1", ({ as, onClick, content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__as = _filled_guard($scope2_reason, 4), $fg__content = _filled_guard($scope2_reason, 6);
		_dynamic_tag($scope2_id, "a", _client_renders($scope2_reason, 3) ? 0 : as, {
			onClick,
			content
		}, 1, 0, 0, _write_guard($scope2_reason, 3), $scope2_reason, 3, 0, 4);
		_patch_render($scope2_id, "a2", (($fg__as ? " d" : "") + ($fg__content ? " f" : "")).slice(1), $scope2_reason, 3);
		_write_if($scope2_reason, 3) && _scope($scope2_id, {
			d: _write_if($scope2_reason, 2) && as,
			f: _write_if($scope2_reason, 0) && content
		}) || ($fg__as && _patch_write($scope2_id, "xd", as, 1), $fg__content && _patch_write($scope2_id, "xf", content, 1));
	}, $scope0_id) };
	const Message = { content: _content("a3", (input) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason(), $ui__input_before__OR__input_after = _unfilled_if($scope3_reason, 0), $fg__input_before = _filled_guard($scope3_reason, 1);
		_html(_text_mark($scope3_id, "a", input.before + input.after, _write_guard($scope3_reason, 0) * 2, $scope3_reason, 0));
		_patch_render($scope3_id, "a4", (($fg__input_before ? " d" : "") + (_filled_guard($scope3_reason, 2) ? " e" : "")).slice(1), $scope3_reason, 0);
		_scope($scope3_id, { d: _write_if($scope3_reason, 2) && $ui__input_before__OR__input_after && input.before }) || $fg__input_before && _unfilled_if($scope3_reason, 2) && _patch_write($scope3_id, "xd", input.before, 1);
	}, $scope0_id) };
	let x = 1;
	_set_scope_reason(2210);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 2);
	Wrap.content({
		as: "div",
		onClick: _resume_scoped(function() {
			console.log(x++);
		}, "a0", $scope0_id),
		content: _content_resume("a6", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_after << 1 | $uf__input_after << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 1);
			Message.content({
				before: "hello",
				after: input.after
			});
			_patch_child_end();
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a5", $cg__input_after);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_after__closures, _scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			}), $cg__input_after && "a5", 0);
			_resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_patch_let($scope0_id, "a8", x);
	_scope($scope0_id, {
		d: input.after,
		e: x,
		f: _write_if($scope0_reason, 0) && $input_after__closures,
		a: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.after, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a7", "d");
	_resume_branch($scope0_id);
}, 1);
