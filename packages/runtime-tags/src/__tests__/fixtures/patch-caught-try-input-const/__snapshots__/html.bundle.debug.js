// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_filters = _client_guard($scope0_reason, 0), $wg__input_filters = _write_guard($scope0_reason, 0), $wi__input_filters = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $filters_label__closures = new Set();
	const $filters_fail__closures = new Set();
	const filters = input.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", filters.fail ? boom() : "ok", $wg__input_filters, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_fail#0:6/subscribe", $cg__input_filters);
		_subscribe(_unfilled_if($scope0_reason, 0) && $filters_fail__closures, _scope($scope2_id, { _: $wi__input_filters && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), $cg__input_filters && "__tests__/template.marko_2_filters_fail#0:6/subscribe", $wg__input_filters);
		$wg__input_filters || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<div><button>${_text_mark($scope1_id, "#text/0", filters.label, $wg__input_filters, $scope0_reason, 0)}</button></div>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_filters_label#0:5/subscribe", $cg__input_filters);
		_subscribe(_unfilled_if($scope0_reason, 0) && $filters_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:4"), $cg__input_filters && "__tests__/template.marko_1_filters_label#0:5/subscribe", $wg__input_filters);
		$wg__input_filters || _resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_scope($scope0_id, {
		filters_label: filters?.label,
		"ClosureScopes:filters_label/7": $wi__input_filters && $filters_label__closures,
		"ClosureScopes:filters_fail/8": $wi__input_filters && _unfilled_if($scope0_reason, 0) && $filters_fail__closures
	}, "__tests__/template.marko", 0, { filters_label: ["filters.label", "4:8"] }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_filters_label#5/subscribers", "filters_label");
}, 1);
