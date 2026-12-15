// template.marko
const $setup = [[[
	"Ta",
	"a6",
	"",
	"a3"
]]];
_shells({
	a5: "a5,",
	a6: [[[[
		"Pa",
		"a5",
		"1"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_pending__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.pending, () => {
			const $scope2_id = _scope_id();
			_script($scope2_id, "a0", 0, _filled_guard($scope0_reason, 0));
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, {}), $cg__input_label && "a1", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 1, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("waiting");
	}, void 0, "a3");
	_script($scope0_id, "a4", 0, $fg__input_label);
	_scope($scope0_id, {
		d: input.label,
		f: _write_if($scope0_reason, 0) && $input_label__closures,
		g: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_pending__closures
	}) || $fg__input_label && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
}, 1);
