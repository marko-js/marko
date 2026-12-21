// tags/show-label.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/show-label.marko/shell#2",
	"__tests__/tags/show-label.marko/content#0"
]]];
_shells({
	"__tests__/tags/show-label.marko/content#0": "__tests__/tags/show-label.marko/content#0",
	"__tests__/tags/show-label.marko/shell#2": "__tests__/tags/show-label.marko/shell#2;E ;<span><button> </button></span>",
	"__tests__/tags/show-label.marko": [$setup$1, ";b%;<!><!><!>"]
});
var show_label_default = _template("__tests__/tags/show-label.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$2 = $global();
	const filters = $global$2.data.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span><button>${_text_mark($scope1_id, "#text/0", filters.label, 1, 4, 0)}</button></span>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "__tests__/tags/show-label.marko/subscribe/filters_label#3", 0, 1);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/tags/show-label.marko", "2:2");
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("x");
	}, 0, "__tests__/tags/show-label.marko/content#0", "__tests__/tags/show-label.marko/shell#2");
	_fill_global_subscribe("__tests__/tags/show-label.marko/global/$global_data#1", $scope0_id);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#1",
	"__tests__/template.marko/content#0"
]]];
_shells({
	"__tests__/template.marko/content#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", $global$1.data.filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_fill_global_subscribe("__tests__/template.marko/global/$global_data#2", $scope1_id);
		_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		show_label_default({});
		_patch_child_end();
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
	}, 0, "__tests__/template.marko/content#0", "__tests__/template.marko/shell#1");
}, 1);
