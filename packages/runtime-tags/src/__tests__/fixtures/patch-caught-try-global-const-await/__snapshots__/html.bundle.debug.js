// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;E%b%;<div><button><!><!></button></div>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]]],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_p__closures = new Set();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", filters.fail ? boom() : "ok", 1, 4, 0)}</p>`);
		_unfilled_if() && _patch_subscribe($scope3_id, "__tests__/template.marko_3_filters_fail#0:6/subscribe", 0, 1);
		_scope($scope3_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.p, (v) => {
			const $scope2_id = _scope_id();
			_html(`<div><button>${_text_mark($scope2_id, "#text/0", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope2_id, "#text/1", filters.label, 2, 4, 0)}</button></div>`);
			_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_label#0:5/subscribe", 0, 1);
			_scope($scope2_id, {}, "__tests__/template.marko", "7:12");
		}, 1, 0, 0, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_p#0:3/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:4"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_p#0:3/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_3*content");
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#7", $scope0_id);
	_scope($scope0_id, {
		input_p: input.p,
		filters_label: filters?.label,
		"ClosureScopes:input_p/7": _write_if($scope0_reason, 0) && $input_p__closures
	}, "__tests__/template.marko", 0, {
		input_p: ["input.p"],
		filters_label: ["filters.label", "4:8"]
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_p#3/subscribers", "input_p"), _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_filters_label#5/subscribers", "filters_label"));
}, 1);
