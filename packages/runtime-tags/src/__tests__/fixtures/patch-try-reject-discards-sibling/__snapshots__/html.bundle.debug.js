// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<strong> </strong>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<em> </em>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"], ["PatchAwaitBody:#text/1", "__tests__/template.marko_4*content"]]], ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_first__OR__input_second = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_first__closures = new Set();
	const $input_second__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.first, (value) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "2:4");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_await($scope1_id, "#text/1", input.second, (value) => {
			const $scope4_id = _scope_id();
			_html(`<strong>${_text_mark($scope4_id, "#text/0", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</strong>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "3:4");
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_first#0:3/subscribe", 1);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_second#0:4/subscribe", 1);
		$wi__input_first__OR__input_second && _subscribe(_unfilled_if($scope0_reason, 2) && $input_second__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_first__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_first#0:3/subscribe", 0), _client_guard($scope0_reason, 2) && "__tests__/template.marko_1_input_second#0:4/subscribe", 0);
		$wi__input_first__OR__input_second && _resume_branch($scope1_id);
	}, void 0, (error) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", error.message, 1, 4, 0)}</p>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_scope($scope0_id, {
		"ClosureScopes:input_first/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_first__closures,
		"ClosureScopes:input_second/6": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_second__closures
	}, "__tests__/template.marko", 0);
}, 1);
