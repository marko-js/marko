// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a5",
	"a4"
]]];
_shells({
	a4: "a4",
	a5: "a5;D ;<p> </p>",
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a3", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }), $cg__input_early && "a3", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		const unit = $global$1.unit;
		const fmt = _bind_resume((b) => b + unit, "a0", $scope2_id);
		_html(`<em>${_text_mark($scope2_id, "a", fmt($global$1.brand), 1, 4, 0)}</em>`);
		_fill_global_subscribe("a1", $scope2_id);
		_fill_global_subscribe("a2", $scope2_id);
		_unfilled_if() && _patch_write($scope2_id, "wb", unit, 1);
		_unfilled_if() && _patch_write($scope2_id, "wc", fmt, 1);
		_scope($scope2_id, {
			b: _unfilled_if() && unit,
			c: _unfilled_if() && fmt
		});
	}, 0, "a4", "a5");
	_scope($scope0_id, { e: $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures });
}, 1);
