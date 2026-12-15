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
	a2: "a2",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a5: "a5 !;b%;<!><!><!>"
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
		_html(`<div><button>${_text_mark($scope1_id, "a", filters.label, 1, 4, 0)}</button></div>`);
		_unfilled_if() && _patch_subscribe($scope1_id, "a0", 0, 1);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, 0, "a2", "a3");
	_if(() => {
		if (filters.reject) {
			const $scope3_id = _scope_id();
			let open = true;
			_if(() => {
				{
					const $scope4_id = _scope_id();
					_html(`<p>${_escape(boom())}</p>`);
					_scope($scope4_id, {});
					return 0;
				}
			}, $scope3_id, "a", 1, 1, 0, 0, 1);
			_patch_let($scope3_id, "a4", open);
			_scope($scope3_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, $scope0_page, 1, 0, 0, ["a5"]);
	_fill_global_subscribe("a6", $scope0_id);
	_scope($scope0_id, { d: filters?.label }) || _patch_write($scope0_id, "xd", filters?.label) && _patch_subscribers($scope0_id, "a7", "d");
}, 1);
