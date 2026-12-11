// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b4"]]];
_shells({
	b2: "b2",
	b3: "b3;D%c%;<p><!>:<!></p>",
	b4: [[[[
		"Ta",
		"b3",
		"b2"
	]]], ";b%;<!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_promise = _write_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 2), $cg__input_promise = _client_guard($scope0_reason, 1), $wi__input_promise__OR__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope2_id, "b", x, $wg__input_promise * 2, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b0", $cg__input_label);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b1", $cg__input_promise);
			_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__x__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { _: $wi__input_promise__OR__input_label && _scope_with_id($scope1_id) }), $cg__input_label && "b0", $wg__input_promise || $wg__input_label), $cg__input_promise && "b1", $wg__input_promise || $wg__input_label);
			$wg__input_promise || $wg__input_label || _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "a", err.message, 2, 4, 0));
			_scope($scope3_id, {});
		}, 0, "b2");
		$wi__input_promise__OR__input_label && _scope($scope1_id, { g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $await_content__x__closures });
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, { f: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_label__closures });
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
			_set_scope_reason(10);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				label: "static"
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
