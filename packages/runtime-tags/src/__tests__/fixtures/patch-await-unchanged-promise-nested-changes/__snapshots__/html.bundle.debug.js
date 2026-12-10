// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%;<span><!> <!></span>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	_await($scope0_id, "#text/0", resolveAfter(1, 1), (value) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(input.label, 1), (label) => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", value, 0, 0, 0)} ${_text_mark($scope2_id, "#text/1", label, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)}</span>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:3/subscribe", 1);
		$wi__input_label && _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {}, "__tests__/template.marko", "2:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_label#0:3/subscribe", 0);
		$wi__input_label && _resume_branch($scope1_id);
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, { "ClosureScopes:input_label/4": $wi__input_label && _unfilled_if($scope0_reason, 0) && $input_label__closures }, "__tests__/template.marko", 0);
}, 1);
