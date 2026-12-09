// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<form method=POST action=/inner><input name=inner></form>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko_2*content"]]], ";D l%;<p> </p><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_outer = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_inner__closures = new Set();
	_await($scope0_id, "#text/0", input.outer, (outer) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", outer, $wg__input_outer, $scope0_reason, 0)}</p>`);
		_await($scope1_id, "#text/1", input.inner, (inner) => {
			const $scope2_id = _scope_id();
			_html(`<form method=POST action=/inner><input${_attr_input_value($scope2_id, "#input/0", inner, 0, 1, $scope0_reason, 1)} name=inner>${_el_mark($scope2_id, "#input/0", _write_guard($scope0_reason, 1))}</form>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_inner#0:4/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_inner__closures, _scope($scope1_id, {}, "__tests__/template.marko", "1:2"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_inner#0:4/subscribe", $wg__input_outer);
		$wg__input_outer || _resume_branch($scope1_id);
	}, 1, 0, 1, 0, $scope0_reason, 0);
	_scope($scope0_id, { "ClosureScopes:input_inner/5": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_inner__closures }, "__tests__/template.marko", 0);
}, 1);
