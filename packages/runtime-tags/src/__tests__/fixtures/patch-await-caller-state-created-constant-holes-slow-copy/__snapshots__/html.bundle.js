// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b2"]]];
_shells({
	b2: "b2; D%c%;<p><!>:<!></p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_kind = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_kind = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3), $cg__input_label = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_kind__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<p${_attr_class(input.kind, $scope1_id, "a", $scope0_reason, 2)}>${_text_mark($scope1_id, "b", input.label, $wg__input_label, $scope0_reason, 3)}:${_text_mark($scope1_id, "c", x, $wg__input_promise * 2, $scope0_reason, 1)}</p>${_el_mark($scope1_id, "a", $wg__input_kind)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b0", $cg__input_kind);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "b1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_kind__closures, _scope($scope1_id, {}), $cg__input_kind && "b0", $wg__input_promise || $wg__input_kind || $wg__input_label), $cg__input_label && "b1", $wg__input_promise || $wg__input_kind || $wg__input_label);
		$wg__input_promise || $wg__input_kind || $wg__input_label || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_kind__closures,
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_label__closures
	});
});

// template.marko
_shells({
	a: "a !a1; b%;<button class=swap>swap</button><!><!>",
	a0: [[
		["a3"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(8);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				label: "static",
				kind: "plain"
			});
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_script($scope0_id, "a1");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a2", p);
	_scope($scope0_id, { g: _write_if($scope0_reason, 1) && p });
}, 1);
