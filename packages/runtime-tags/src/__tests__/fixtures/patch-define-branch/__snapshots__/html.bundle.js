// template.marko
_shells({ a: "a !a2;b%b ;<!><!><button>+</button>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_x = _client_guard($scope0_reason, 0), $wg__input_x = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_x__closures = /* @__PURE__ */ new Set();
	let s = 1;
	const foo = { content: _content("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", input.x, $wg__input_x, $scope0_reason, 0)}</em>`);
		$cg__input_x && _patch_render($scope1_id, "a1");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_x__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_x && "a1", $wg__input_x);
		$wg__input_x || _resume_branch($scope1_id);
	}, $scope0_id) };
	_if(() => {
		{
			const $scope2_id = _scope_id();
			_patch_child(0);
			foo.content({});
			_patch_child_end();
			_scope($scope2_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", s);
	_scope($scope0_id, {
		e: input.x,
		f: s,
		g: _write_if($scope0_reason, 0) && $input_x__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
