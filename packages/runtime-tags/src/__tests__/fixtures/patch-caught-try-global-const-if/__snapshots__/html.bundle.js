// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"Ta",
	"a2",
	"a3"
]]];
_shells({
	a2: "a2;D ;<p> </p>",
	a3: "a3",
	a: [$setup, ";b%;<!><!><!>"],
	a1: "a1;D ;<button> </button>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope3_id, "a5", 0, 1);
		_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_html("<div>");
		_if(() => {
			if (filters.label) {
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "a", filters.label, 1, 4, 0)}</button>`);
				_unfilled_if() && _patch_subscribe($scope2_id, "a0", 0, 1);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, $scope1_page, 1, 0, 0, ["a1"]);
		_html(`</div>${_el_mark($scope1_id, "a", $scope1_page)}`);
		_unfilled_if() && _patch_subscribe($scope1_id, "a4", 0, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, "a3", "a2");
	_fill_global_subscribe("a6", $scope0_id);
	_scope($scope0_id, { c: filters?.label }) || _patch_write($scope0_id, "xc", filters?.label) && _patch_subscribers($scope0_id, "a7", "c");
}, 1);
