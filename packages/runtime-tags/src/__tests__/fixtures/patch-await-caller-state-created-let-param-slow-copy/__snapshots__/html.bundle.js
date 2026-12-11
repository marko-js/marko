// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b3"]]];
_shells({
	b3: "b3 !b0; D%c%;<button class=inc><!>:<!></button>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_start__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let n = input.start;
		_html(`<button class=inc>${_text_mark($scope1_id, "b", n)}:${_text_mark($scope1_id, "c", x, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b0");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b1", $cg__input_start);
		_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "b2", n);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_start__closures, _scope($scope1_id, { f: n }), $cg__input_start && "b1");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_start__closures });
});

// template.marko
_shells({
	a: "a !a2; b%;<button class=swap>swap</button><!><!>",
	a1: [[
		["a4"],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: p,
				start: input.start
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a2");
	$fg__input_start && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "g");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		h: $wi__input_show && p
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xg", input.start, !_server_guard($scope0_reason, 2));
}, 1);
