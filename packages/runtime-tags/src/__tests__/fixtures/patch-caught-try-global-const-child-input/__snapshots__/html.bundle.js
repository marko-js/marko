// tags/show-label.marko
const $setup$1 = [[]];
_shells({ b: "b;D ;<button> </button>" });
var show_label_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>`);
	_scope($scope0_id, {});
});

// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]]];
_shells({
	a3: "a3;D ;<p> </p>",
	a2: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope2_id, "a1", 0, 1);
		_scope($scope2_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html("<div>");
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		show_label_default({ label: filters.label });
		_patch_child_end();
		_html("</div>");
		_unfilled_if() && _patch_subscribe($scope1_id, "a0", 0, 1);
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, "a2", "a3");
	_fill_global_subscribe("a4", $scope0_id);
	_scope($scope0_id, { c: filters?.label }) || _patch_write($scope0_id, "xc", filters?.label) && _patch_subscribers($scope0_id, "a5", "c");
}, 1);
