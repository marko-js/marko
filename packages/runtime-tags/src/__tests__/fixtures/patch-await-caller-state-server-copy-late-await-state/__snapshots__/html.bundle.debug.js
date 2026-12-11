// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[["PatchAwaitBody:#text/0", "__tests__/tags/show-await.marko_1*content"]]];
_shells({
	"__tests__/tags/show-await.marko_2*content": "__tests__/tags/show-await.marko_2*content;D ;<b> </b>",
	"__tests__/tags/show-await.marko_1*content": [[[[
		"PatchAwaitBody:#text/3",
		"__tests__/tags/show-await.marko_2*content",
		"1"
	]], ["__tests__/tags/show-await.marko_1"]], ";D l D l%;<p> </p><button class=q> </button><!><!>"],
	"__tests__/tags/show-await.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_await_default = _template("__tests__/tags/show-await.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_await($scope0_id, "#text/0", input.promise, (x) => {
		const $scope1_id = _scope_id();
		let n = 0;
		let q = Promise.resolve("k");
		_html(`<p>${_text_mark($scope1_id, "#text/0", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p><button class=q>${_text_mark($scope1_id, "#text/2", n)}</button>${_el_mark($scope1_id, "#button/1")}`);
		_await($scope1_id, "#text/3", q, (y) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", y)}</b>`);
			_scope($scope2_id, {}, "__tests__/tags/show-await.marko", "6:4");
		}, 1, 1, 1, 0, 0, 0, 1);
		_script($scope1_id, "__tests__/tags/show-await.marko_1");
		_patch_let($scope1_id, "__tests__/tags/show-await.marko_1_n#6/fill", n);
		_patch_let($scope1_id, "__tests__/tags/show-await.marko_1_q#7/fill", q);
		_scope($scope1_id, { n }, "__tests__/tags/show-await.marko", "1:2", { n: "3:8" });
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=swap>swap</button>${_w0}<!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	_html(`<button class=swap>swap</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	show_await_default({ promise: p });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#5/fill", p);
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
