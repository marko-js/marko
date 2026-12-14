// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a4",
	"a3"
]]];
_shells({
	a4: "a4;D ;<p> </p>",
	a3: "a3 a>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope3_id, "a2", 0, 1);
		_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		const Label = { content: _content("a0", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<button>${_text_mark($scope2_id, "a", filters.label, 1, 4, 0)}</button>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "a1", 0, 1);
			_scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, $scope1_id) };
		_html("<div>");
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Label.content({});
		_patch_child_end();
		_html("</div>");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, "a3", "a4");
	_fill_global_subscribe("a5", $scope0_id);
	_scope($scope0_id, { c: filters?.label }) || _patch_write($scope0_id, "xc", filters?.label) && _patch_subscribers($scope0_id, "a6", "c");
}, 1);
