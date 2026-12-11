// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "b2"]]];
_shells({
	b2: "b2; bD ;<button class=press>press</button><p> </p>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_onPress = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_onPress__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		_html(`<button class=press>press</button>${_el_mark($scope1_id, "a")}<p>${_text_mark($scope1_id, "b", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_script($scope1_id, "b0", 1, _filled_guard($scope0_reason, 1));
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b1", $cg__input_onPress);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_onPress__closures, _scope($scope1_id, {}), $cg__input_onPress && "b1");
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, {
		e: input.onPress,
		f: _write_if($scope0_reason, 1) && $input_onPress__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.onPress, !_server_guard($scope0_reason, 1));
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
function $onPress(event) {
	event.target.textContent = "pressed";
}
_resume("a0", $onPress);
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
				onPress: $onPress
			});
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_script($scope0_id, "a2");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_scope($scope0_id, { g: _write_if($scope0_reason, 1) && p });
}, 1);
