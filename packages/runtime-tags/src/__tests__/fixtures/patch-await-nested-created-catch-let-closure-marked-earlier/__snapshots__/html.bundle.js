// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a12: "a12;D ;<p> </p>",
	a11: "a11 !a5",
	a17: [[[[
		"Ta",
		"a12",
		"a11"
	]]], ";b%;<!><!><!>"],
	a18: [[[["Pa", "a17"]]], ";b%;<!><!><!>"],
	a19: [[[["Pa", "a18"]]], ";b%;<!><!><!>"],
	a3: "a3;D ;<p> </p>",
	a2: "a2",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a16: [[[[
		"Ta",
		"a19",
		"",
		"a15"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $cg__input_outer = _client_guard($scope0_reason, 4), $wg__input_outer__OR__input_inner = _write_guard($scope0_reason, 0), $cg__input_inner = _client_guard($scope0_reason, 5), $wi__input_inner = _write_if($scope0_reason, 5), $wi__input_outer = _write_if($scope0_reason, 4), $ui__input_outer__OR__input_inner3 = _unfilled_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $sg__input_outer = _server_guard($scope0_reason, 4), $sg__input_inner = _server_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	let $input_inner__closures;
	let $input_outer__closures;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a1", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }), $cg__input_failA && "a1", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a0", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "a2", "a3");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			$input_inner__closures ||= /* @__PURE__ */ new Set();
			$input_outer__closures ||= /* @__PURE__ */ new Set();
			_try($scope3_id, "a", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_await($scope4_id, "a", input.outer, (a) => {
					const $scope5_id = _scope_id(), $ui__input_outer__OR__input_inner2 = _unfilled_if($scope0_reason, 0), $ui__input_inner = _unfilled_if($scope0_reason, 5);
					const $await_content__a__closures = /* @__PURE__ */ new Set();
					_filled_guard($scope0_reason, 4) && $ui__input_inner && _patch_write($scope5_id, "xc", a, !$sg__input_outer);
					_await($scope5_id, "a", input.inner, (b) => {
						const $scope6_id = _scope_id(), $ui__input_outer__OR__input_inner = _unfilled_if($scope0_reason, 0);
						const $await_content2__b__closures = /* @__PURE__ */ new Set();
						_filled_guard($scope0_reason, 5) && _unfilled_if($scope0_reason, 4) && _patch_write($scope6_id, "xc", b, !$sg__input_inner);
						_try($scope6_id, "a", () => {
							_scope_reason();
							const $scope9_id = _scope_id();
							_html(`<p>${_text_mark($scope9_id, "a", a + b === "xy" ? boom("b") : "ok", $wg__input_outer__OR__input_inner, $scope0_reason, 0)}</p>`);
							_unfilled_if($scope0_reason, 4) && $cg__input_outer && _patch_subscribe($scope9_id, "a8");
							_unfilled_if($scope0_reason, 5) && $cg__input_inner && _patch_subscribe($scope9_id, "a9");
							_patch_render($scope9_id, "a10", ((_filled_guard($scope0_reason, 4) ? " ^^c" : "") + (_filled_guard($scope0_reason, 5) ? " ^c" : "")).slice(1), $scope0_reason, 0);
							_subscribe(_unfilled_if($scope0_reason, 5) && $await_content2__b__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $await_content__a__closures, _scope($scope9_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope6_id) }), $cg__input_outer && "a8", $wg__input_outer__OR__input_inner), $cg__input_inner && "a9", $wg__input_outer__OR__input_inner);
							$wg__input_outer__OR__input_inner || _resume_branch($scope9_id);
						}, void 0, () => {
							_scope_reason();
							const $scope7_id = _scope_id();
							let q = input.label;
							_html(`<button class=q>${_text_mark($scope7_id, "b", q)}</button>${_el_mark($scope7_id, "a")}<em>${_text_mark($scope7_id, "c", input.label, $wg__input_label, $scope0_reason, 1)}</em>`);
							_script($scope7_id, "a4");
							_script($scope7_id, "a5");
							_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope7_id, "a6", $cg__input_label);
							_filled_guard($scope0_reason, 1) && _patch_let($scope7_id, "a7", q);
							_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope7_id, {
								d: q,
								_: _scope_with_id($scope6_id),
								Cj: $wi__input_label && 1
							}), $cg__input_label && "a6");
						}, 0, "a11", "a12");
						_scope($scope6_id, {
							c: $wi__input_outer && $ui__input_outer__OR__input_inner && b,
							o: $wi__input_inner && ($ui__input_outer__OR__input_inner || _unfilled_if($scope0_reason, 3)) && $await_content2__b__closures
						});
					}, 1, 0, 0, 0, $scope0_reason, 5);
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope5_id, "a13", 1);
					_subscribe($ui__input_inner && $input_inner__closures, _scope($scope5_id, {
						c: $wi__input_inner && $ui__input_outer__OR__input_inner2 && a,
						n: $wi__input_outer && ($ui__input_outer__OR__input_inner2 || _unfilled_if($scope0_reason, 3)) && $await_content__a__closures
					}), $cg__input_inner && "a13", 0);
					_resume_branch($scope5_id);
				}, 1, 0, 0, 0, $scope0_reason, 4);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope4_id, "a14", 1);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_outer__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }), $cg__input_outer && "a14", 0);
				_resume_branch($scope4_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a15");
			_scope($scope3_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a16"], $scope0_reason, 3);
	_scope($scope0_id, {
		e: input.label,
		h: $wi__input_show && ($ui__input_show || $ui__input_outer__OR__input_inner3 || _unfilled_if($scope0_reason, 4)) && input.outer,
		i: $wi__input_show && ($ui__input_show || $ui__input_outer__OR__input_inner3 || _unfilled_if($scope0_reason, 5)) && input.inner,
		j: $wi__input_label && $input_label__closures,
		k: $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		m: $wi__input_inner && ($ui__input_outer__OR__input_inner3 || $ui__input_show) && $input_inner__closures,
		l: $wi__input_outer && ($ui__input_outer__OR__input_inner3 || $ui__input_show) && $input_outer__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a20", "e"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xh", input.outer, !$sg__input_outer) && $cg__input_show && _patch_subscribers($scope0_id, "a21", "h"), _filled_guard($scope0_reason, 5) && $ui__input_show && _patch_write($scope0_id, "xi", input.inner, !$sg__input_inner) && $cg__input_show && _patch_subscribers($scope0_id, "a22", "i"));
}, 1);
