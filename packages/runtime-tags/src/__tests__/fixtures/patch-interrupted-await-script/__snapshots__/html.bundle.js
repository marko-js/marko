// template.marko
const $setup = [[[
	"Tb",
	"a5",
	"",
	"a4"
]]];
_shells({
	a6: "a6;D ;<p> </p>",
	a5: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a: [$setup, "; b%;<output></output><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_pending__closures = /* @__PURE__ */ new Set();
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.pending, () => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</p>`);
			_script($scope2_id, "a2", $wg__input_label, _filled_guard($scope0_reason, 0));
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a3", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a3", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 1, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("waiting");
	}, void 0, "a4");
	_script($scope0_id, "a0", 1, $fg__input_label);
	_scope($scope0_id, {
		e: input.label,
		g: _write_if($scope0_reason, 0) && $input_label__closures,
		h: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_pending__closures
	}) || $fg__input_label && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
