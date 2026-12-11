// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b1"]]];
_shells({
	b1: "b1;D%c%;<p><!>:<!></p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_kind = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_kind = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_kind__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.kind, $wg__input_kind, $scope0_reason, 1)}:${_text_mark($scope1_id, "b", x, $wg__input_promise * 2, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b0", $cg__input_kind);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_kind__closures, _scope($scope1_id, {}), $cg__input_kind && "b0", $wg__input_promise || $wg__input_kind);
		$wg__input_promise || $wg__input_kind || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_kind__closures });
});

// template.marko
_shells({
	a4: [[
		["a1"],
		[],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<b> </b>${_w0}<!>`)($template)}`],
	a: "a !a5; b%;<button class=swap>swap</button><!><!>",
	a3: [[[[
		"Ta",
		"a4",
		"",
		"a2"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1), $ui__input_label = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}</b>`);
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "b", 0);
				show_await_default({
					promise: p,
					kind: "static"
				});
				_patch_child_end();
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
				_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
					_: _scope_with_id($scope1_id),
					b: _existing_scope($childScope)
				}), $cg__input_label && "a0", $wg__input_label), "a1", $wg__input_label);
				$wg__input_label || _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<em>loading</em>");
			}, void 0, "a2");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a3"], $scope0_reason, 1);
	_script($scope0_id, "a5");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a7", p);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || $ui__input_label) && input.label,
		h: $wi__input_show && p,
		i: _write_if($scope0_reason, 2) && ($ui__input_label || $ui__input_show) && $input_label__closures,
		j: $p__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xg", input.label, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a6", "g");
}, 1);
