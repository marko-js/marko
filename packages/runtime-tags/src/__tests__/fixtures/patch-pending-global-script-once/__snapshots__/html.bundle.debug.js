// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"",
	"__tests__/template.marko/content#4"
]]];
_shells({
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<p> </p>",
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#6"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_pending__closures = new Set();
	const $global$1 = $global();
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.pending, () => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 0)}</p>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_label#3", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { "ClosureSignalIndex:input_label/5": $wi__input_label && 1 }, "__tests__/template.marko", "3:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#3", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, 1, 0, 1, $scope0_reason, 1);
		_script($scope1_id, "__tests__/template.marko/effect/input_label#0", 0, _filled_guard($scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_pending#2", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_pending__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", 0), _client_guard($scope0_reason, 1) && "__tests__/template.marko/subscribe/input_pending#2", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("waiting");
	}, void 0, "__tests__/template.marko/content#4");
	_scope($scope0_id, {
		input_label: input.label,
		"ClosureScopes:input_label/5": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_pending/6": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_pending__closures
	}, "__tests__/template.marko", 0, { input_label: ["input.label"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
