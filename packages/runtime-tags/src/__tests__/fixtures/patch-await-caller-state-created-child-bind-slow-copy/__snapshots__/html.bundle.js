// tags/child-press.marko
const $template$1 = "<button class=press>press</button>";
const $setup$1 = [[]];
_shells({ b: "b; ;<button class=press>press</button>" });
var child_press_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onPress = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button class=press>press</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_onPress);
	_scope($scope0_id, { d: input.onPress }) || $fg__input_onPress && _patch_write($scope0_id, "xd", input.onPress, !_server_guard($scope0_reason, 0));
});

// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "c1"]]];
_shells({
	c1: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&D l`)(" b")};${/*@__PURE__*/ ((_w0) => `${_w0}<p> </p>`)($template$1)}`],
	c: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_set_scope_reason(($scope0_page ? _updates_from($scope0_reason, 1) : 0) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		child_press_default({ onPress: _resume_scoped(function(event) {
			event.target.textContent = "pressed:" + input.label;
		}, "c0", $scope1_id) });
		_patch_child_end();
		_html(`<p>${_text_mark($scope1_id, "b", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { e: input.label }) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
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
			_set_scope_reason(2);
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
