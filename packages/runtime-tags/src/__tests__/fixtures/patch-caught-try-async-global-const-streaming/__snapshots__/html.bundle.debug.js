// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_3*content"
]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	const $global$1 = $global();
	const filters = $global$1.data.filters;
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (v) => {
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "#text/0", v, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "3:4");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_promise#0:3/subscribe", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_promise#0:3/subscribe", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<i>wait</i>");
	}, () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<div><button>${_text_mark($scope2_id, "#text/0", filters.label, 1, 4, 0)}</button></div>`);
		_unfilled_if() && _patch_subscribe($scope2_id, "__tests__/template.marko_2_filters_label#0:5/subscribe", 0, 1);
		_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
	}, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_fill_global_subscribe("__tests__/template.marko_0_$global_data#6", $scope0_id);
	_scope($scope0_id, {
		filters_label: filters?.label,
		"ClosureScopes:input_promise/6": $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	}, "__tests__/template.marko", 0, { filters_label: ["filters.label", "1:8"] }) || _patch_write($scope0_id, "PatchMarkedWrite:filters_label", filters?.label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_filters_label#5/subscribers", "filters_label");
}, 1);
