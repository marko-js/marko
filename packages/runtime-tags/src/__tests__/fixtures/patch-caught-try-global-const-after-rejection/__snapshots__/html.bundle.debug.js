// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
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
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell !;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_fail#0:4/subscribe", 0, 1);
		_scope($scope2_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<div><button>${_text_mark($scope1_id, "#text/0", filters.label, 1, 4, 0)}</button></div>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "__tests__/template.marko_1_filters_label#0:3/subscribe", 0, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:4");
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_if(() => {
		if (filters.reject) {
			const $scope3_id = _scope_id();
			let open = true;
			_if(() => {
				if (open) {
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom())}</p>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "11:4");
					return 0;
				}
			}, $scope3_id, "#text/0", 1, 1, 0, 0, 1);
			_patch_let($scope3_id, "__tests__/template.marko_3_open#1/fill", open);
			_scope($scope3_id, {}, "__tests__/template.marko", "9:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko_3*shell"]);
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#7", $scope0_id);
	_scope($scope0_id, { filters_label: filters?.label }, "__tests__/template.marko", 0, { filters_label: ["filters.label", "4:8"] }) || _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_filters_label#3/subscribers", "filters_label");
}, 1);
