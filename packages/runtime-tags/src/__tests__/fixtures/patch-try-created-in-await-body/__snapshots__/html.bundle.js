// template.marko
_shells({
	a5: "a5 !a0; D%c%;<button><!> <!></button>",
	a6: [[[["Ta", "a5"]]], ";b%;<!><!><!>"],
	a: "a;b%;<!><!><!>",
	a4: [[[["Pa", "a6"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (value) => {
				const $scope2_id = _scope_id();
				const $await_content__value__closures = /* @__PURE__ */ new Set();
				_try($scope2_id, "a", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					let count = 0;
					_html(`<button>${_text_mark($scope3_id, "b", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)} ${_text_mark($scope3_id, "c", count, 2)}</button>${_el_mark($scope3_id, "a")}`);
					_script($scope3_id, "a0");
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "a1", $cg__input_promise);
					_patch_let($scope3_id, "a2", count);
					_subscribe(_unfilled_if($scope0_reason, 2) && $await_content__value__closures, _scope($scope3_id, {
						d: count,
						_: $wi__input_promise && _scope_with_id($scope2_id)
					}), $cg__input_promise && "a1");
				});
				$wi__input_promise && _scope($scope2_id, { g: (_unfilled_if($scope0_reason, 2) || _unfilled_if($scope0_reason, 1)) && $await_content__value__closures });
			}, 1, 0, 0, 0, $scope0_reason, 2);
			$cg__input_promise && _patch_render($scope1_id, "a3");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: $wi__input_promise && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a3", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
