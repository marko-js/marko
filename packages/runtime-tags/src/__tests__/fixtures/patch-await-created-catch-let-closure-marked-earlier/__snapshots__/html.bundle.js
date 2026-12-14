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
	a10: "a10;D ;<p> </p>",
	a9: "a9 !a5",
	a14: [[[[
		"Ta",
		"a10",
		"a9"
	]]], ";b%;<!><!><!>"],
	a15: [[[["Pa", "a14"]]], ";b%;<!><!><!>"],
	a3: "a3;D ;<p> </p>",
	a2: "a2",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a13: [[[[
		"Ta",
		"a15",
		"",
		"a12"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_failA = _client_guard($scope0_reason, 1), $wg__input_failA = _write_guard($scope0_reason, 1), $cg__input_promise = _client_guard($scope0_reason, 3), $wg__input_promise = _write_guard($scope0_reason, 3), $wi__input_promise = _write_if($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_promise = _unfilled_if($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 0), $wi__input_failA = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_failA__closures = /* @__PURE__ */ new Set();
	let $input_promise__closures;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a1", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_failA__closures, _scope($scope2_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }), $cg__input_failA && "a1", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</i>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a0", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "a2", "a3");
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			$input_promise__closures ||= /* @__PURE__ */ new Set();
			_try($scope3_id, "a", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_await($scope4_id, "a", input.promise, (v) => {
					const $scope5_id = _scope_id();
					const $await_content__v__closures = /* @__PURE__ */ new Set();
					_try($scope5_id, "a", () => {
						_scope_reason();
						const $scope8_id = _scope_id();
						_html(`<p>${_text_mark($scope8_id, "a", v === "fail" ? boom("b") : "ok", $wg__input_promise, $scope0_reason, 3)}</p>`);
						_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope8_id, "a8", $cg__input_promise);
						_subscribe(_unfilled_if($scope0_reason, 3) && $await_content__v__closures, _scope($scope8_id, { _: $wi__input_promise && _scope_with_id($scope5_id) }), $cg__input_promise && "a8", $wg__input_promise);
						$wg__input_promise || _resume_branch($scope8_id);
					}, void 0, () => {
						_scope_reason();
						const $scope6_id = _scope_id();
						let q = input.label;
						_html(`<button class=q>${_text_mark($scope6_id, "b", q)}</button>${_el_mark($scope6_id, "a")}<em>${_text_mark($scope6_id, "c", input.label, $wg__input_label, $scope0_reason, 0)}</em>`);
						_script($scope6_id, "a4");
						_script($scope6_id, "a5");
						_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope6_id, "a6", $cg__input_label);
						_filled_guard($scope0_reason, 0) && _patch_let($scope6_id, "a7", q);
						_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope6_id, {
							d: q,
							_: _scope_with_id($scope5_id),
							Ci: $wi__input_label && 1
						}), $cg__input_label && "a6");
					}, 0, "a9", "a10");
					_scope($scope5_id, { l: $wi__input_promise && (_unfilled_if($scope0_reason, 3) || _unfilled_if($scope0_reason, 2)) && $await_content__v__closures });
				}, 1, 0, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope4_id, "a11", 1);
				_subscribe(_unfilled_if($scope0_reason, 3) && $input_promise__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }), $cg__input_promise && "a11", 0);
				_resume_branch($scope4_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a12");
			_scope($scope3_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a13"], $scope0_reason, 2);
	_scope($scope0_id, {
		e: input.label,
		h: _write_if($scope0_reason, 2) && ($ui__input_show || $ui__input_promise) && input.promise,
		i: $wi__input_label && $input_label__closures,
		j: $wi__input_failA && _unfilled_if($scope0_reason, 1) && $input_failA__closures,
		k: $wi__input_promise && ($ui__input_promise || $ui__input_show) && $input_promise__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a16", "e"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xh", input.promise, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 2) && _patch_subscribers($scope0_id, "a17", "h"));
}, 1);
