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
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_late = _client_guard($scope0_reason, 0), $wg__input_late = _write_guard($scope0_reason, 0), $wi__input_late = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_late__closures = new Set();
	const $global$1 = $global();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.late ? boom("late") : "ok", $wg__input_late, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_late#0:3/subscribe", $cg__input_late);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_late__closures, _scope($scope1_id, { _: $wi__input_late && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_late && "__tests__/template.marko_1_input_late#0:3/subscribe", $wg__input_late);
		$wg__input_late || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id(), $scope2_page = _page_render();
		const unit = "km";
		_for_of([1, 2], (i) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", $global$1.brand + unit, 1, 4, 0)}</em>`);
			_fill_global_subscribe("__tests__/template.marko_3_$global_brand#0:12_unit#2:1", $scope2_id);
			_scope($scope3_id, { _: $scope2_page && _unfilled_if() && _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:6");
		}, 0, $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_3*shell", 0, 0);
		_unfilled_if() && _patch_write($scope2_id, "PatchWrite:unit", unit, 1);
		_scope($scope2_id, { unit: _unfilled_if() && unit }, "__tests__/template.marko", "6:4", { unit: "7:12" });
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0", 0);
	_scope($scope0_id, { "ClosureScopes:input_late/4": $wi__input_late && _unfilled_if($scope0_reason, 0) && $input_late__closures }, "__tests__/template.marko", 0);
}, 1);
