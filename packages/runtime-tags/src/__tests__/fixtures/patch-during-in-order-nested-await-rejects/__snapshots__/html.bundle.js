// template.marko
_shells({ a: "a !a2; b%;<button>toggle</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_inner = _write_guard($scope0_reason, 1), $wi__input_inner = _write_if($scope0_reason, 1), $cg__input_inner = _client_guard($scope0_reason, 1), $wg__input_outer = _write_guard($scope0_reason, 0), $fg__input_outer = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.outer, (a) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", a, $wg__input_outer)}</b>`);
				_await($scope2_id, "b", input.inner, (n) => {
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "a", n, $wg__input_inner)}</em>`);
					$wi__input_inner && _scope($scope3_id, {});
				}, $wg__input_inner, 1, 0, 0, $scope0_reason, 1);
				$cg__input_inner && _patch_render($scope2_id, "a0");
				_subscribe($wi__input_inner && $input_inner__closures, _scope($scope2_id, {}), $cg__input_inner && "a0", $wg__input_outer);
				$wg__input_outer || $wg__input_inner && _resume_branch($scope2_id);
			}, void 0, 1, 0, 0, $scope0_reason, 0);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	$fg__input_outer && _patch_render($scope0_id, "a1", "e");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		e: input.outer,
		f: input.inner,
		g: open,
		i: $wi__input_inner && $input_inner__closures
	}) || ($fg__input_outer && _patch_write($scope0_id, "xe", input.outer, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.inner, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "f"));
}, 1);
