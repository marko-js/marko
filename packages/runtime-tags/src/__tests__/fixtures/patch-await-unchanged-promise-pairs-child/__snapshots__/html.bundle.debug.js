// tags/shows-value.marko
const $template$1 = "<button>set</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[[
	"PatchAwaitBody:#text/1",
	"__tests__/tags/shows-value.marko_1*content",
	"1"
]], ["__tests__/tags/shows-value.marko_0"]];
_shells({
	"__tests__/tags/shows-value.marko_1*content": "__tests__/tags/shows-value.marko_1*content __tests__/tags/shows-value.marko_1_count#0:5/subscribe;D ;<span> </span>",
	"__tests__/tags/shows-value.marko": [$setup$1, "; b%;<button>set</button><!><!>"]
});
var shows_value_default = _template("__tests__/tags/shows-value.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}`);
	_await($scope0_id, "#text/1", input.promise, (value) => {
		const $scope1_id = _scope_id(), $fg__input_promise = _filled_guard($scope0_reason, 0);
		$fg__input_promise && _patch_write($scope1_id, "PatchMarkedWrite:value", value, !_server_guard($scope0_reason, 0));
		_html(`<span>${_text_mark($scope1_id, "#text/0", count + value)}</span>`);
		_patch_render($scope1_id, "__tests__/tags/shows-value.marko_1_count#0:5_value#2/setup", $fg__input_promise && "value");
		_subscribe($count__closures, _scope($scope1_id, { value }, "__tests__/tags/shows-value.marko", "3:2", { value: "3:8" }), "__tests__/tags/shows-value.marko_1_count#0:5/subscribe");
	}, 1, 0, 1, 0, $scope0_reason, 0, 1);
	_script($scope0_id, "__tests__/tags/shows-value.marko_0");
	_patch_let($scope0_id, "__tests__/tags/shows-value.marko_0_count#5/fill", count);
	_scope($scope0_id, {
		count: _write_if($scope0_reason, 0) && count,
		"ClosureScopes:count/6": $count__closures
	}, "__tests__/tags/shows-value.marko", 0, { count: "1:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D l/${_w0}&b`)($walks$1)};${((_w0) => `<p> </p>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	shows_value_default({ promise: resolveAfter(1, 1) });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
