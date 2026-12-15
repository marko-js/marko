// tags/catcher.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/catcher.marko_1*content",
	"__tests__/tags/catcher.marko_2*content"
]]];
_shells({
	"__tests__/tags/catcher.marko_3*content": "__tests__/tags/catcher.marko_3*content;D%c%;<em><!> <!></em>",
	"__tests__/tags/catcher.marko_2*content": "__tests__/tags/catcher.marko_2*content",
	"__tests__/tags/catcher.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/catcher.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/catcher.marko": [$setup$1, ";b%;<!><!><!>"]
});
var catcher_default = _template("__tests__/tags/catcher.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", $global$1.value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", $global$1.label, 1, 4, 0)} ${_text_mark($scope3_id, "#text/1", v, 2, 4, 0)}</em>`);
			_fill_global_subscribe("__tests__/tags/catcher.marko_3_$global_label#0:9", $scope3_id);
			_scope($scope3_id, {}, "__tests__/tags/catcher.marko", "2:4");
		}, 1, 0, 1);
		_fill_global_subscribe("__tests__/tags/catcher.marko_1_$global_value#0:7", $scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<s>caught</s>");
	}, 0, "__tests__/tags/catcher.marko_2*content", "__tests__/tags/catcher.marko_1*content");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&%c`)("b%c")};${((_w0) => `<!>${_w0}<!><!>`)($template$1)}`],
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	catcher_default({});
	_patch_child_end();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			catcher_default({});
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
