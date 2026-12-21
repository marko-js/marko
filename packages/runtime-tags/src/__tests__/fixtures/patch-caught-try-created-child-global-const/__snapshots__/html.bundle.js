// tags/show-label.marko
const $setup$1 = [[[
	"Ta",
	"b2",
	"b0"
]]];
_shells({
	b0: "b0",
	b2: "b2;E ;<span><button> </button></span>",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var show_label_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span><button>${_text_mark($scope1_id, "a", filters.label, 1, 4, 0)}</button></span>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "b3", 0, 1);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		_scope_id();
		_html("x");
	}, 0, "b0", "b2");
	_fill_global_subscribe("b1", $scope0_id);
});

// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a1",
	"a0"
]]];
_shells({
	a0: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a1: "a1;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", $global$1.data.filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_fill_global_subscribe("a2", $scope1_id);
		_scope($scope1_id, {});
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		show_label_default({});
		_patch_child_end();
		_scope($scope2_id, { a: _existing_scope($childScope) });
	}, 0, "a0", "a1");
}, 1);
