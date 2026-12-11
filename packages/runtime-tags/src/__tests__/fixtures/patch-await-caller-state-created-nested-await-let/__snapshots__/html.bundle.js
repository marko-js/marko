// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b5"]]];
_shells({
	b4: "b4 !b0; D%c%;<button class=m><!>:<!></button>",
	b5: [[[["Pa", "b4"]]], ";b%;<!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_await($scope1_id, "a", Promise.resolve(x + "!"), (y) => {
			const $scope2_id = _scope_id(), $fg__input_promise = _filled_guard($scope0_reason, 0);
			let m = y;
			let n = x;
			_html(`<button class=m>${_text_mark($scope2_id, "b", m)}:${_text_mark($scope2_id, "c", n, 2)}</button>${_el_mark($scope2_id, "a")}`);
			_script($scope2_id, "b0");
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "b1", $cg__input_promise);
			$fg__input_promise && _patch_let($scope2_id, "b2", m);
			$fg__input_promise && _patch_let($scope2_id, "b3", n);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope2_id, {
				f: m,
				g: n
			}), $cg__input_promise && "b1");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, { d: _unfilled_if($scope0_reason, 0) && $await_content__x__closures });
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
_shells({
	a: "a !;b%;<!><!><!>",
	a0: [[
		["a2"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({ promise: p });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a1", p);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && p });
}, 1);
