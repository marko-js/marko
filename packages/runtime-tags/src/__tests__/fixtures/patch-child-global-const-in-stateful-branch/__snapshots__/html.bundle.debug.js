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
	const $global$1 = $global();
	const filters = $global$1.data.filters;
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
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_patch_child(0, "#childScope/0");
			show_label_default({});
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#1", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
