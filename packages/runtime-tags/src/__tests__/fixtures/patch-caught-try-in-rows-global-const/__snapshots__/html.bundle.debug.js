// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_3*content",
		"__tests__/template.marko_2*content"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_for_of([1, 2], (n) => {
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "#text/0", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
			_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/template.marko_3_filters_fail#0:3/subscribe", 0, 1);
			_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:4");
		}, void 0, () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", n, 0, 0, 0)}${_text_mark($scope2_id, "#text/1", filters.label, 2, 4, 0)}</b>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_label#0:2/subscribe", 0, 1);
			_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:6");
		}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_3*content");
		_patch_write($scope1_id, "PatchWrite:n", n, 1);
		_scope($scope1_id, {
			n,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "5:2", { n: "5:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#6", $scope0_id);
	_scope($scope0_id, { filters_label: filters?.label }, "__tests__/template.marko", 0, { filters_label: ["filters.label", "4:8"] }) || _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_filters_label#2/subscribers", "filters_label");
}, 1);
