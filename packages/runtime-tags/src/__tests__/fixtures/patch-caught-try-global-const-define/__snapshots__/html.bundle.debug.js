// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#0"
]]];
_shells({
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;D ;<p> </p>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 #childScope/0>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/template.marko/subscribe/filters_fail#6", 0, 1);
		_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const Label = { content: _content("__tests__/template.marko/content#1", () => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_html(`<button>${_text_mark($scope2_id, "#text/0", filters.label, 1, 4, 0)}</button>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/filters_label#4", 0, 1);
			_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:6");
		}, $scope1_id) };
		_html("<div>");
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		Label.content({});
		_patch_child_end();
		_html("</div>");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "7:4");
	}, 0, "__tests__/template.marko/content#0", "__tests__/template.marko/shell#5");
	_fill_global_subscribe("__tests__/template.marko/global/$global_data#2", $scope0_id);
	_scope($scope0_id, { filters_label: filters?.label }, "__tests__/template.marko", 0, { filters_label: ["filters.label", "4:8"] }) || _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/filters_label#3", "filters_label");
}, 1);
