// tags/show-await.marko
const $template = "<!><!><!>";
function mark(calls, value) {
	calls.push(value);
	return value;
}
const $setup$1 = [[["Pa", "b2"]]];
_shells({
	b2: "b2;D%c%c%lD ;<p><!>:<!>:<!></p><pre> </pre>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_promise = _unfilled_if($scope0_reason, 0);
		const calls = [];
		const { a: $a } = { a: 1 };
		const a = void 0 !== $a ? $a : mark(calls, x.name);
		_html(`<p>${_text_mark($scope1_id, "a", mark(calls, "a"), 0, 0, 0)}:${_text_mark($scope1_id, "b", mark(calls, x.name), $wg__input_promise * 2, $scope0_reason, 0)}:${_text_mark($scope1_id, "c", a, $wg__input_promise * 2, $scope0_reason, 0)}</p><pre>${_text_mark($scope1_id, "d", calls.join(), 0, 0, 0)}</pre>`);
		$ui__input_promise && _patch_write($scope1_id, "wh", calls, 1);
		$ui__input_promise && _patch_write($scope1_id, "wk", $a, 1);
		$cg__input_promise && _patch_render($scope1_id, "b0");
		$cg__input_promise && _patch_render($scope1_id, "b1");
		_scope($scope1_id, {
			h: $ui__input_promise && calls,
			k: $ui__input_promise && $a
		});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	show_await_default({ promise: p });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a0", p);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
