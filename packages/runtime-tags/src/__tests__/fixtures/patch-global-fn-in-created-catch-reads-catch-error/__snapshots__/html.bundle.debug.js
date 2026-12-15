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
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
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
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $ui__err_message = _unfilled_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const fmt = _bind_resume((b) => b + err.message, "__tests__/template.marko_2/fmt", $scope2_id);
		_html(`<em>${_text_mark($scope2_id, "#text/0", fmt($global$1.brand), 1, 4, 0)}</em>`);
		_fill_global_subscribe("__tests__/template.marko_2_$global_brand#0:10_fmt#4", $scope2_id);
		_unfilled_if() && _patch_write($scope2_id, "PatchWrite:err_message", err?.message, 1);
		_unfilled_if() && _patch_write($scope2_id, "PatchWrite:fmt", fmt, 1);
		_scope($scope2_id, {
			err_message: ($ui__err_message || _unfilled_if()) && err?.message,
			fmt: ($ui__err_message || _unfilled_if()) && fmt
		}, "__tests__/template.marko", "6:4", {
			err_message: ["err.message", "6:11"],
			fmt: "7:12"
		});
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_early/4": $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures }, "__tests__/template.marko", 0);
}, 1);
