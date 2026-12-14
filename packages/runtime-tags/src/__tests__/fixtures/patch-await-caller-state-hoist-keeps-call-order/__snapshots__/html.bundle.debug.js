// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function mark(calls, value) {
	calls.push(value);
	return value;
}
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_1*content": "__tests__/tags/show-await.marko_1*content;D%c%c%lD ;<p><!>:<!>:<!></p><pre> </pre>",
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id(), $ui__input_promise = _unfilled_if($scope0_reason, 0);
		const calls = [];
		const { a: $a } = { a: 1 };
		const a = void 0 !== $a ? $a : mark(calls, x.name);
		_html(`<p>${_text_mark($scope1_id, "#text/0", mark(calls, "a"), 0, 0, 0)}:${_text_mark($scope1_id, "#text/1", mark(calls, x.name), $wg__input_promise * 2, $scope0_reason, 0)}:${_text_mark($scope1_id, "#text/2", a, $wg__input_promise * 2, $scope0_reason, 0)}</p><pre>${_text_mark($scope1_id, "#text/3", calls.join(), 0, 0, 0)}</pre>`);
		$ui__input_promise && _patch_write($scope1_id, "PatchWrite:calls", calls, 1);
		$ui__input_promise && _patch_write($scope1_id, "PatchWrite:$a", $a, 1);
		$cg__input_promise && _patch_render($scope1_id, "__tests__/tags/show-await.marko_1_x_name#6_calls#7/setup");
		$cg__input_promise && _patch_render($scope1_id, "__tests__/tags/show-await.marko_1_x_name#6_calls#7_$a#10/setup");
		_scope($scope1_id, {
			calls: $ui__input_promise && calls,
			$a: $ui__input_promise && $a
		}, "__tests__/tags/show-await.marko", "6:2", {
			calls: "7:10",
			$a: 0
		});
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	show_await_default({ promise: p });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#4/fill", p);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
