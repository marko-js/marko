// tags/child-counter.marko
const $template$1 = "<button class=count> </button>";
const $walks = " D l";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button class=count> </button>" });
_stateful_return("b");
var child_counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=count>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	const $return = n;
	_script($scope0_id, "b0");
	_patch_let($scope0_id, "b1", n);
	_scope($scope0_id, { c: n });
	return $return;
});

// tags/show-await.marko
const $template = "<!><!><!>";
const $setup = [[["Pa", "c1"]]];
_shells({
	c1: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `0${_w0}&D%c%l`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<em><!>:<!></em>`)($template$1)}`],
	c: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $childScope = _peek_scope_id($scope1_id, "a", 0, 1);
		let v = child_counter_default({});
		_var($scope1_id, "b", $childScope, "c0");
		_patch_child_end();
		_html(`<em>${_text_mark($scope1_id, "c", v)}:${_text_mark($scope1_id, "d", x, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</em>`);
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, 1, 0, 1, 0, $scope0_reason, 0);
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
			show_await_default({ promise: p });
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
