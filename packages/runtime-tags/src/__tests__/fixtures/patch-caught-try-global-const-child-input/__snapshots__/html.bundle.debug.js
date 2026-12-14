// tags/show-label.marko
const $template$1 = "<button> </button>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/show-label.marko": "__tests__/tags/show-label.marko;D ;<button> </button>" });
var show_label_default = _template("__tests__/tags/show-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>`);
	_scope($scope0_id, {}, "__tests__/tags/show-label.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_fail#0:3/subscribe", 0, 1);
		_scope($scope2_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<div>");
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		show_label_default({ label: filters.label });
		_patch_child_end();
		_html("</div>");
		_unfilled_if() && _patch_subscribe($scope1_id, "__tests__/template.marko_1_filters_label#0:2/subscribe", 0, 1);
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "7:4");
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#6", $scope0_id);
	_scope($scope0_id, { filters_label: filters?.label }, "__tests__/template.marko", 0, { filters_label: ["filters.label", "4:8"] }) || _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_filters_label#2/subscribers", "filters_label");
}, 1);
