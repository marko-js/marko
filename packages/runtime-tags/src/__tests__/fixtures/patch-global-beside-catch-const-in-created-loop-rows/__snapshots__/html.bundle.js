// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a3",
	"a2"
]], ["a5"]];
_shells({
	a2: "a2",
	a3: "a3;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"],
	a1: "a1;D ;<em> </em>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_late = _client_guard($scope0_reason, 0), $wg__input_late = _write_guard($scope0_reason, 0), $wi__input_late = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_late__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.late ? boom("late") : "ok", $wg__input_late, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a4", $cg__input_late);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_late__closures, _scope($scope1_id, { _: $wi__input_late && _scope_with_id($scope0_id) }), $cg__input_late && "a4", $wg__input_late);
		$wg__input_late || _resume_branch($scope1_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const unit = "km";
		_for_of([1, 2], (i) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "a", $global$1.brand + unit, 1, 4, 0)}</em>`);
			_fill_global_subscribe("a0", $scope2_id);
			_scope($scope3_id, { _: $scope2_page && _unfilled_if() && _scope_with_id($scope2_id) });
		}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "a1", 0, 0);
		_unfilled_if() && _patch_write($scope2_id, "wb", unit, 1);
		_scope($scope2_id, { b: _unfilled_if() && unit });
	}, 0, "a2", "a3");
	_script($scope0_id, "a5", 0);
	_scope($scope0_id, { e: $wi__input_late && _unfilled_if($scope0_reason, 0) && $input_late__closures });
}, 1);
