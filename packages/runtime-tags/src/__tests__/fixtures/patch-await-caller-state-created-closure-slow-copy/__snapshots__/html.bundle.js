// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b1"]]];
_shells({
	b1: "b1;D%c%;<span><!>:<!></span>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_other = _client_guard($scope0_reason, 1), $wg__input_promise = _write_guard($scope0_reason, 0), $wg__input_other = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_other__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "a", input.other, $wg__input_other, $scope0_reason, 1)}:${_text_mark($scope1_id, "b", x, $wg__input_promise * 2, $scope0_reason, 0)}</span>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b0", $cg__input_other);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_other__closures, _scope($scope1_id, {}), $cg__input_other && "b0", $wg__input_promise || $wg__input_other);
		$wg__input_promise || $wg__input_other || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_other__closures });
});

// template.marko
_shells({
	a: "a !a1; b b%;<button class=q>q</button><button class=swap>swap</button><!><!>",
	a0: [[
		["a4", "a5"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let q = "q0";
	let p = input.promise;
	_html(`<button class=q>q</button>${_el_mark($scope0_id, "a")}<button class=swap>swap</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(10);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				other: q
			});
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", q);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_scope($scope0_id, {
		h: $wi__input_show && q,
		i: $wi__input_show && p
	});
}, 1);
