// template.marko
const $setup = [[[
	"Ta",
	"a6",
	"",
	"a5"
]]];
_shells({
	a9: "a9;D ;<p> </p>",
	a6: [[[["Pb", "a9"]]], ";b%b%;<!><!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"],
	a7: "a7,"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	const $input_pending__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_script($scope2_id, "a2", 0, _filled_guard($scope0_reason, 1));
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a3", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_label && "a3", 0);
				_resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a7"], $scope0_reason, 0);
		_await($scope1_id, "b", input.pending, () => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "a4", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope3_id, { Ch: $wi__input_label && 1 }), $cg__input_label && "a4", $wg__input_label);
			$wg__input_label || _resume_branch($scope3_id);
		}, 1, 0, 1, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", $cg__input_show);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", 1);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_pending__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a0", $wg__input_show), _client_guard($scope0_reason, 2) && "a1", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("waiting");
	}, void 0, "a5");
	_scope($scope0_id, {
		e: input.label,
		h: $wi__input_label && $input_label__closures,
		g: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_show__closures,
		i: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_pending__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)) && $cg__input_show && _patch_subscribers($scope0_id, "a8", "e");
}, 1);
