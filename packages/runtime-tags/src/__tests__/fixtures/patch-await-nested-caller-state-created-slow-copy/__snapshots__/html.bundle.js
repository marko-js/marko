// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b3"]]];
_shells({
	b2: "b2;D%c%;<b><!>:<!></b>",
	b3: [[[["Pa", "b2"]]], ";b%bD ;<!><!><p> </p>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_inner = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3), $wg__input_promise = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_inner__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.inner, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", y, $wg__input_inner, $scope0_reason, 2)}:${_text_mark($scope2_id, "b", input.label, $wg__input_label * 2, $scope0_reason, 3)}</b>`);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "b0", $wg__input_inner || $wg__input_label);
			$wg__input_inner || $wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_html(`<p>${_text_mark($scope1_id, "b", x, $wg__input_promise, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "b1", 1);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_inner__closures, _scope($scope1_id, {}), _client_guard($scope0_reason, 2) && "b1", $wg__input_promise);
		$wg__input_promise || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 1);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 3) && _unfilled_if($scope0_reason, 3) && $input_label__closures,
		g: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_inner__closures
	});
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
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let q = input.inner;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(34 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: input.promise,
				inner: q,
				label: "static"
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
	$fg__input_promise && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "g");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", q);
	_scope($scope0_id, {
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise,
		h: $wi__input_show && q
	}) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xg", input.promise, !_server_guard($scope0_reason, 2));
}, 1);
