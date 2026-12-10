// template.marko
_shells({
	a4: "a4;D%c%;<p><!>:<!></p>",
	a5: [[[["Pa", "a4"], "a1"]], ";b%;<!><!><!>"],
	a: "a !a6; b%;<button class=open>inc</button><!><!>",
	a3: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", Promise.resolve(input.label), (s) => {
				const $scope2_id = _scope_id();
				const $await_content__s__closures = /* @__PURE__ */ new Set();
				_await($scope2_id, "a", Promise.resolve(n), (x) => {
					const $scope3_id = _scope_id();
					_html(`<p>${_text_mark($scope3_id, "a", s, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope3_id, "b", x, 2)}</p>`);
					_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a0", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__s__closures, _scope($scope3_id, {}), $cg__input_label && "a0");
				}, 1, 1);
				_subscribe($n__closures, _scope($scope2_id, { j: _write_if($scope0_reason, 1) && (_unfilled_if($scope0_reason, 1) || _unfilled_if($scope0_reason, 0)) && $await_content__s__closures }), "a1", 0);
				_resume_branch($scope2_id);
			}, 1, 0, 0, 0, $scope0_reason, 1);
			$cg__input_label && _patch_render($scope1_id, "a2");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_script($scope0_id, "a6");
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", "f");
	_patch_let($scope0_id, "a7", n);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		g: n,
		i: $n__closures
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1));
}, 1);
