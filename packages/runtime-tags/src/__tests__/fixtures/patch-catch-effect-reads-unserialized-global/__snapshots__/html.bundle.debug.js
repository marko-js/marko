// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2_$global_label#0:6",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0), $wg__input_fail = _write_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	const $global$1 = $global();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_fail#0:3/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope1_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_fail && "__tests__/template.marko_1_input_fail#0:3/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>caught</b>${_el_mark($scope2_id, "#b/0")}`);
		_script($scope2_id, "__tests__/template.marko_2_$global_label#0:6");
		_scope($scope2_id, {}, "__tests__/template.marko", "6:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, { "ClosureScopes:input_fail/4": $wi__input_fail && _unfilled_if($scope0_reason, 0) && $input_fail__closures }, "__tests__/template.marko", 0);
}, 1);
