// template.marko
_shells({
	a5: "a5,",
	a: "a;b%;<!><!><!>",
	a4: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_n__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$input_n__closures ||= /* @__PURE__ */ new Set();
		_await($scope1_id, "a", resolveAfter(i, 1), (v) => {
			const $scope2_id = _scope_id(), $fg__input_n = _filled_guard($scope0_reason, 0);
			const t = input.n * v;
			$fg__input_n && _patch_write($scope2_id, "xd", t, !_server_guard($scope0_reason, 0));
			_patch_write($scope2_id, "wb", v, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_n && _patch_subscribe($scope2_id, "a1");
			_patch_render($scope2_id, "a2", $fg__input_n && "^^d", $scope0_reason, 0);
			_script($scope2_id, "a0", 0, $fg__input_n, $fg__input_n && "d", "a3", $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope2_id, {
				b: v,
				d: t
			}), $cg__input_n && "a1", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 0, 0, 0, 0);
		$wi__input_n && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", 0, 0);
	_scope($scope0_id, { e: $wi__input_n && _unfilled_if($scope0_reason, 0) && $input_n__closures });
}, 1);
