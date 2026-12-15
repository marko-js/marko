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
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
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
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const $catch_content__label__closures = new Set();
		const label = err.message + "!";
		_unfilled_if() && _patch_write($scope2_id, "PatchMarkedWrite:label", label);
		const Wrap = { content: _content_resume("__tests__/template.marko_3*content", ({ content }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason();
			_html(`<div class=wrap${_attr("data-label", label, $scope3_id, "#div/0")}>`);
			_dynamic_tag($scope3_id, "#text/1", content, {}, 2, 0, 0, _write_guard($scope3_reason, 0));
			_html(`</div>${_el_mark($scope3_id, "#div/0")}`);
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__label__closures, _scope($scope3_id, { _: $wi__err_message && _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:6"), "__tests__/template.marko_3_label#2:4/subscribe");
		}, $scope2_id) };
		_dynamic_tag($scope2_id, "#text/0", $global$1.p ? "p" : Wrap, {}, 10, _content_resume("__tests__/template.marko_4*content", () => {
			const $scope4_id = _scope_id();
			_scope_reason();
			_html("<em>x</em>");
		}, $scope2_id), 0, $scope2_page);
		_fill_global_subscribe("__tests__/template.marko_2_$global_p#0:16_Wrap#5", $scope2_id);
		_unfilled_if() && _patch_write($scope2_id, "PatchWrite:Wrap", Wrap, 1);
		_scope($scope2_id, {
			label: _unfilled_if() && label,
			Wrap: _unfilled_if() && Wrap,
			"ClosureScopes:label/7": $wi__err_message && $catch_content__label__closures
		}, "__tests__/template.marko", "6:4", {
			label: "7:12",
			Wrap: "8:13"
		});
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_early/4": $wi__input_early && _unfilled_if($scope0_reason, 0) && $input_early__closures }, "__tests__/template.marko", 0);
}, 1);
