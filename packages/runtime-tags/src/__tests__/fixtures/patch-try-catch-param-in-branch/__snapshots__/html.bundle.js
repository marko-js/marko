// template.marko
_shells({
	a5: "a5,done",
	a3: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a2: "a2",
	a: "a !a6; D l%;<button> </button><!><!>",
	a4: [[[[
		"Ta",
		"a3",
		"a2"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show__OR__input_promise = _write_if($scope0_reason, 0), $ui__input_promise = _unfilled_if($scope0_reason, 3), $sg__input_title = _server_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_title__closures;
	let $input_promise__closures;
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_title__closures ||= /* @__PURE__ */ new Set();
			$input_promise__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", input.promise, () => {
					_scope_id();
					_html("done");
				}, 1, 0, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "a1", 1);
				$wi__input_show__OR__input_promise && _subscribe(_unfilled_if($scope0_reason, 3) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 3) && "a1", 0);
				$wi__input_show__OR__input_promise && _resume_branch($scope3_id);
			}, void 0, (err) => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "a", err.message, 1, 4, 0)} ${_text_mark($scope2_id, "b", input.title, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</em>`);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_title && "a0");
			}, 0, "a2", "a3");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a4"], $scope0_reason, 1);
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a9", count);
	_scope($scope0_id, {
		g: (!$sg__input_title || $ui__input_show || $input_title__closures) && input.title,
		h: _write_if($scope0_reason, 1) && ($ui__input_show || $ui__input_promise) && input.promise,
		i: count,
		j: _write_if($scope0_reason, 2) && $input_title__closures,
		k: _write_if($scope0_reason, 3) && ($ui__input_promise || $ui__input_show) && $input_promise__closures
	}) || (_filled_guard($scope0_reason, 2) && (!$sg__input_title || $ui__input_show || $input_title__closures) && _patch_write($scope0_id, "xg", input.title, !$sg__input_title) && _patch_subscribers($scope0_id, "a7", "g"), _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xh", input.promise, !_server_guard($scope0_reason, 3)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a8", "h"));
}, 1);
