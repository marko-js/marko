// template.marko
function boom(message) {
	throw new Error(message);
}
_shells({
	a3: "a3",
	a4: "a4;b%bD ;<!><!><span> </span>",
	a: "a;b%;<!><!><!>",
	a5: [[[[
		"Ta",
		"a4",
		"a3"
	]]], ";b%;<!><!><!>"],
	a2: "a2 !a0; b%;<button>toggle</button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3), $cg__input_label = _client_guard($scope0_reason, 3), $wi__input_show__OR__input_fail__OR__input_label = _write_if($scope0_reason, 0), $ui__input_fail = _unfilled_if($scope0_reason, 2), $ui__input_label = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_fail__closures;
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_fail__closures ||= /* @__PURE__ */ new Set();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_if(() => {
					if (input.fail) {
						const $scope4_id = _scope_id();
						let open = true;
						_html(`<button>toggle</button>${_el_mark($scope4_id, "a")}`);
						_if(() => {
							{
								const $scope5_id = _scope_id();
								_html(`<p>${_escape(boom("body"))}</p>`);
								_scope($scope5_id, {});
								return 0;
							}
						}, $scope4_id, "b", 1, 1, 0, 0, 1);
						_script($scope4_id, "a0");
						_patch_let($scope4_id, "a1", open);
						_scope($scope4_id, { c: open });
						return 0;
					}
				}, $scope2_id, "a", 1, $wg__input_fail, 1, 0, 0, ["a2"], $scope0_reason, 2);
				_html(`<span>${_text_mark($scope2_id, "b", input.label, $wg__input_label, $scope0_reason, 3)}</span>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a6", $cg__input_fail);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "a7", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_fail__OR__input_label && _scope_with_id($scope1_id) }), $cg__input_fail && "a6", $wg__input_fail || $wg__input_label), $cg__input_label && "a7", $wg__input_fail || $wg__input_label);
				$wg__input_fail || $wg__input_label || _resume_branch($scope2_id);
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {});
			}, 0, "a3", "a4");
			$wi__input_show__OR__input_fail__OR__input_label && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a5"], $scope0_reason, 1);
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_fail) && input.fail,
		f: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		g: _write_if($scope0_reason, 2) && ($ui__input_fail || $ui__input_show) && $input_fail__closures,
		h: _write_if($scope0_reason, 3) && ($ui__input_label || $ui__input_show) && $input_label__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.fail, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a8", "e"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "a9", "f"));
}, 1);
