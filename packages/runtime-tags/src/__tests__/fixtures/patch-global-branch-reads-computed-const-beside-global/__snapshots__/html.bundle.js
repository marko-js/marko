// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const unit = [1].map(String)[0];
	_if(() => {
		if ($global$1.show) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", $global$1.brand + unit, 1, 4, 0)}</em>`);
			_fill_global_subscribe("a0", $scope1_id);
			_unfilled_if() && _patch_write($scope0_id, "wb", unit);
			_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $scope0_page, 1, 0, 0, ["a1"]);
	_fill_global_subscribe("a2", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "wb", unit, 1);
	_scope($scope0_id, { b: _unfilled_if() && unit });
}, 1);
