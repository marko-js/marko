// template.marko
function boom() {
	throw new Error("boom");
}
_shells({
	a3: "a3;D ;<p> </p>",
	a2: "a2",
	a: "a;b%;<!><!><!>",
	a4: [[[[
		"Ta",
		"a3",
		"a2"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const filters = $global().data.filters;
	_for_of([1, 2], (n) => {
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
			_unfilled_if() && _patch_subscribe($scope3_id, "a1", 0, 1);
			_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope1_id) });
		}, void 0, () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", n, 0, 0, 0)}${_text_mark($scope2_id, "b", filters.label, 2, 4, 0)}</b>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "a0", 0, 1);
			_scope($scope2_id, { _: _scope_with_id($scope1_id) });
		}, 0, "a2", "a3");
		_patch_write($scope1_id, "wc", n, 1);
		_scope($scope1_id, {
			c: n,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a4", 0, 0);
	_fill_global_subscribe("a5", $scope0_id);
	_scope($scope0_id, { c: filters?.label }) || _patch_write($scope0_id, "xc", filters?.label) && _patch_subscribers($scope0_id, "a6", "c");
}, 1);
