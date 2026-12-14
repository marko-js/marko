// tags/fmt-view.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/fmt-view.marko": "__tests__/tags/fmt-view.marko;D ;<em> </em>" });
var fmt_view_default = _template("__tests__/tags/fmt-view.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.fn($global$2.brand), 1, (2 | $uf__input) << 1, 0)}</em>`);
	_fill_global_subscribe("__tests__/tags/fmt-view.marko_0_input#2_$global_brand#4", $scope0_id, _client_guard($scope0_reason, 0));
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input", input, 1);
	_scope($scope0_id, { input: (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input }, "__tests__/tags/fmt-view.marko", 0, { input: 0 });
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
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_early = _client_guard($scope0_reason, 0), $wg__input_early = _write_guard($scope0_reason, 0), $wi__input_early = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_early__closures = new Set();
	const $global$1 = $global();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.early ? boom("early") : "ok", $wg__input_early, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_early#0:3/subscribe", $cg__input_early);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_early__closures, _scope($scope1_id, { _: $wi__input_early && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_early && "__tests__/template.marko_1_input_early#0:3/subscribe", $wg__input_early);
		$wg__input_early || _resume_branch($scope1_id);
	}, void 0, () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const unit = $global$1.unit;
		_unfilled_if() && _patch_write($scope2_id, "PatchMarkedWrite:unit", unit);
		const fmt = _bind_resume((b) => b + unit, "__tests__/template.marko_2/fmt", $scope2_id);
		_if(() => {
			if ($global$1.show) {
				const $scope3_id = _scope_id();
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
				fmt_view_default({ fn: fmt });
				_patch_child_end();
				_scope($scope3_id, {
					_: $scope2_page && _unfilled_if() && _scope_with_id($scope2_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "9:6");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, $scope2_page, 1, 0, 0, ["__tests__/template.marko_3*shell"]);
		_fill_global_subscribe("__tests__/template.marko_2_$global_unit#0:6", $scope2_id);
		_fill_global_subscribe("__tests__/template.marko_2_$global_show#0:9", $scope2_id);
		_unfilled_if() && _patch_write($scope2_id, "PatchWrite:fmt", fmt, 1);
		_scope($scope2_id, {
			unit: $scope2_page && _unfilled_if() && unit,
			fmt: _unfilled_if() && fmt
		}, "__tests__/template.marko", "6:4", {
			unit: "7:12",
			fmt: "8:12"
		});
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_early/4": $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures }, "__tests__/template.marko", 0);
}, 1);
