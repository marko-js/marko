// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b4"]]];
_shells({
	b4: "b4 !b1;D%c%c%l ;<p><!>|<!>|<!></p><button class=log>log</button>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let b = x;
		let a = {
			v: b,
			self: _resume_scoped(() => a, "b0", $scope1_id)
		};
		_html(`<p>${_text_mark($scope1_id, "a", b, 1, _client_guard($scope0_reason, 0) << 1, 0)}|${_text_mark($scope1_id, "b", input.label, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}|${_text_mark($scope1_id, "c", "", 2, 0, 0)}</p><button class=log>log</button>${_el_mark($scope1_id, "d")}`);
		_script($scope1_id, "b1");
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b2", $cg__input_label);
		_filled_guard($scope0_reason, 0) && _patch_let($scope1_id, "b3", a);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { h: a }), $cg__input_label && "b2");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			show_await_default({
				promise: input.promise,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	$fg__input_promise && $cg__input_show && _patch_render($scope0_id, "a0", "e");
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a1", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.promise,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label
	}) || ($fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 2)), $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 3)));
}, 1);
