// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/panel.marko": "__tests__/tags/panel.marko;b%;<!><!><!>",
	"__tests__/tags/panel.marko_1*shell": "__tests__/tags/panel.marko_1*shell;D ;<em> </em>"
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_unit = _client_guard($scope0_reason, 1), $ui__input_unit__OR__input_show = _unfilled_if($scope0_reason, 0), $ui__input_unit = _unfilled_if($scope0_reason, 1), $sg__input_unit = _server_guard($scope0_reason, 1), $fg__input_unit = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	$fg__input_unit && ($ui__input_unit__OR__input_show || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:input_unit", input.unit, !$sg__input_unit);
	const fmt = _bind_resume((b) => b + input.unit, "__tests__/tags/panel.marko_0/fmt", $scope0_id);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", fmt($global$1.brand), 1, (2 | _updates_from($scope0_reason, 1)) << 1, 0)}</em>`);
			_fill_global_subscribe("__tests__/tags/panel.marko_1_fmt#0:5_$global_brand#0:8", $scope1_id, $cg__input_unit);
			$cg__input_unit && _patch_render($scope1_id, "__tests__/tags/panel.marko_1_fmt#0:5/setup");
			_scope($scope1_id, { _: ($scope0_page && _unfilled_if() || _write_if($scope0_reason, 1)) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/panel.marko_1*shell"], $scope0_reason, 2);
	$fg__input_unit && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/tags/panel.marko_1_fmt#0:5/setup", "fmt");
	_scope($scope0_id, {
		input_unit: ($ui__input_unit__OR__input_show || $ui__input_unit || _unfilled_if()) && input.unit,
		fmt: ($ui__input_unit__OR__input_show || $ui__input_unit || _unfilled_if()) && fmt
	}, "__tests__/tags/panel.marko", 0, {
		input_unit: ["input.unit"],
		fmt: "1:8"
	}) || $fg__input_unit && ($ui__input_unit__OR__input_show || _unfilled_if()) && _patch_write($scope0_id, "PatchMarkedWrite:fmt", fmt, !$sg__input_unit);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_2*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_early#0:3/subscribe", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_early && "__tests__/template.marko_1_input_early#0:3/subscribe", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		panel_default({
			unit: "km",
			show: true
		});
		_patch_child_end();
		_scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_early/4": $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures }, "__tests__/template.marko", 0);
}, 1);
