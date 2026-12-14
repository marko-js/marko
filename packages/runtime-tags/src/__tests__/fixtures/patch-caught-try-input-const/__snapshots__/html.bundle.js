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
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_filters = _client_guard($scope0_reason, 0), $wg__input_filters = _write_guard($scope0_reason, 0), $wi__input_filters = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $filters_label__closures = /* @__PURE__ */ new Set();
	const $filters_fail__closures = /* @__PURE__ */ new Set();
	const filters = input.filters;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", filters.fail ? boom() : "ok", $wg__input_filters, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a1", $cg__input_filters);
		_subscribe(_unfilled_if($scope0_reason, 0) && $filters_fail__closures, _scope($scope2_id, { _: $wi__input_filters && _scope_with_id($scope0_id) }), $cg__input_filters && "a1", $wg__input_filters);
		$wg__input_filters || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<div><button>${_text_mark($scope1_id, "a", filters.label, $wg__input_filters, $scope0_reason, 0)}</button></div>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_filters);
		_subscribe(_unfilled_if($scope0_reason, 0) && $filters_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_filters && "a0", $wg__input_filters);
		$wg__input_filters || _resume_branch($scope1_id);
	}, 0, "a2", "a3");
	_scope($scope0_id, {
		f: filters?.label,
		h: $wi__input_filters && $filters_label__closures,
		i: $wi__input_filters && _unfilled_if($scope0_reason, 0) && $filters_fail__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", filters?.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "f");
}, 1);
