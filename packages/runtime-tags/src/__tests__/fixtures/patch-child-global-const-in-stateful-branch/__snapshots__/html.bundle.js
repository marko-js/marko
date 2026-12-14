// tags/show-label.marko
const $setup = [[[
	"Ta",
	"b2",
	"b1"
]]];
_shells({
	b1: "b1",
	b2: "b2;E ;<span><button> </button></span>",
	b: [$setup, ";b%;<!><!><!>"]
});
var show_label_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span><button>${_text_mark($scope1_id, "a", filters.label, 1, 4, 0)}</button></span>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "b0", 0, 1);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("x");
	}, 0, "b1", "b2");
	_fill_global_subscribe("b3", $scope0_id);
});

// template.marko
_shells({ a: "a !a0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_patch_child(0);
			show_label_default({});
			_patch_child_end();
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", open);
	_scope($scope0_id, { c: open });
}, 1);
