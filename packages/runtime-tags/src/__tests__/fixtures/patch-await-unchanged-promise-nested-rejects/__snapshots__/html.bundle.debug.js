// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content,<span>ok</span>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/0",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_3*content"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_fail = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_fail__closures = new Set();
	_await($scope0_id, "#text/0", resolveAfter(1, 1), () => {
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.fail ? rejectAfter(new Error("nope"), 1) : resolveAfter(1, 1), () => {
				const $scope4_id = _scope_id();
				_html("<span>ok</span>");
			}, 1, 0, 0, 0, $scope0_reason, 0);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:3/subscribe", 1);
			$wi__input_fail && _subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:4"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_2_input_fail#0:3/subscribe", 0);
			$wi__input_fail && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html("<b>oops</b>");
		}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_2*content");
		$wi__input_fail && _scope($scope1_id, {}, "__tests__/template.marko", "2:2");
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, { "ClosureScopes:input_fail/4": $wi__input_fail && _unfilled_if($scope0_reason, 0) && $input_fail__closures }, "__tests__/template.marko", 0);
}, 1);
