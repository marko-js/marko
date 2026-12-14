// tags/one.marko
const $template$2 = "<i>one</i>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/one.marko": "^__tests__/tags/one.marko,<i>one</i>" });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = `one ${input.id}`;
	_html("<i>one</i>");
	return $return;
});

// tags/two.marko
const $template$1 = "<b>two</b>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/two.marko": "^__tests__/tags/two.marko,<b>two</b>" });
var two_default = _template("__tests__/tags/two.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = `two ${input.id}`;
	_html("<b>two</b>");
	return $return;
});

// template.marko
const $template = "<!><!><span> </span><!><!>";
const $walks = "b1bD l%c";
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_2*content",
	"",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko": [$setup, ";b1bD l%;<!><!><span> </span><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_id = _write_guard($scope0_reason, 2), $cg__input_id = _client_guard($scope0_reason, 2), $wi__input_id = _write_if($scope0_reason, 2), $fg__input_which = _filled_guard($scope0_reason, 1), $fg__input_id = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_id__closures = new Set();
	const $inputwhichOneTwo_scope = _peek_scope_id();
	let v = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.which ? one_default : two_default, { id: input.id }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko_0_v#9/var");
	_var($scope0_id, "#scopeOffset/1", $inputwhichOneTwo_scope, "__tests__/template.marko_0_v#9/var");
	_html(`<span>${_text_mark($scope0_id, "#text/2", v)}</span>`);
	_try($scope0_id, "#text/3", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.id, $wg__input_id, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_id#0:7/subscribe", $cg__input_id);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_id__closures, _scope($scope2_id, {
			_: $wi__input_id && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_id/10": $wi__input_id && 1
		}, "__tests__/template.marko", "5:2"), $cg__input_id && "__tests__/template.marko_2_input_id#0:7/subscribe", $wg__input_id);
		$wg__input_id || _resume_branch($scope2_id);
	}, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`loading ${_text_mark($scope1_id, "#text/0", input.id, $wg__input_id * 2)}`);
		$cg__input_id && _patch_render($scope1_id, "__tests__/template.marko_1_input_id#0:7/subscribe");
		_subscribe($wi__input_id && $input_id__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko_1_input_id#0:7/subscribe", $wg__input_id);
	}, void 0, "__tests__/template.marko_1*content");
	(!_client_guard($scope0_reason, 1) || !$cg__input_id) && _patch_render($scope0_id, "__tests__/template.marko_0_input_which#6_input_id#7/setup", (($fg__input_which ? " input_which" : "") + ($fg__input_id ? " input_id" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_which: $wi__input_id && _unfilled_if($scope0_reason, 0) && input.which,
		input_id: input.id,
		"ClosureScopes:input_id/10": $wi__input_id && $input_id__closures
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_id: ["input.id"]
	}) || ($fg__input_which && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 1)), $fg__input_id && _patch_write($scope0_id, "PatchMarkedWrite:input_id", input.id, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_id#7/subscribers", "input_id"));
}, 1);
