// template.marko
_shells({
	a: "a !a3; D l%;<button class=toggle> </button><!><!>",
	a2: "a2;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let n = 0;
	const unit = "km";
	const fmt = _resume_scoped((b) => b + unit, "a0", $scope0_id);
	_html(`<button class=toggle>${_text_mark($scope0_id, "b", n)}</button>${_el_mark($scope0_id, "a")}`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", fmt($global$1.brand), 1, 4, 0)}</em>`);
		_fill_global_subscribe("a1", $scope0_id);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a2", 0, 0);
	_script($scope0_id, "a3");
	_unfilled_if() && _patch_write($scope0_id, "we", unit, 1);
	_unfilled_if() && _patch_write($scope0_id, "wf", fmt, 1);
	_patch_let($scope0_id, "a4", n);
	_scope($scope0_id, {
		d: n,
		e: _unfilled_if() && unit,
		f: _unfilled_if() && fmt
	});
}, 1);
