// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#7",
	"",
	"__tests__/template.marko/content#5"
]]];
_shells({
	"__tests__/template.marko/shell#8": "__tests__/template.marko/shell#8 __tests__/template.marko/subscribe/note#4!__tests__/template.marko/effect#2;D b lD ;<form method=POST action=/send><input name=msg><input name=note></form><ul> </ul>",
	"__tests__/template.marko/shell#7": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#8"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $note__closures = new Set();
	const $input_thread__closures = new Set();
	let note = input.note;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.thread, (thread) => {
			const $scope2_id = _scope_id();
			_html(`<form method=POST action=/send><input${_attr_input_value($scope2_id, "#input/0", input.msg, 0, 1, $scope0_reason, 2)} name=msg>${_el_mark($scope2_id, "#input/0", _write_guard($scope0_reason, 2))}<input${_attr_input_value($scope2_id, "#input/1", note, _resume_scoped((_new_note) => note = _new_note, "__tests__/template.marko/fn/$valueChange#0", $scope2_id))} name=note>${_el_mark($scope2_id, "#input/1")}</form><ul>${_text_mark($scope2_id, "#text/2", thread, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</ul>`);
			_script($scope2_id, "__tests__/template.marko/effect#2");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_msg#3", $cg__input_msg);
			_subscribe($note__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _scope($scope2_id, {}, "__tests__/template.marko", "3:4", { "ControlledHandler:#input/1": ["valueChange"] }), $cg__input_msg && "__tests__/template.marko/subscribe/input_msg#3"), "__tests__/template.marko/subscribe/note#4");
		}, 1, 0, 1, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_thread#1", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_thread__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), _client_guard($scope0_reason, 1) && "__tests__/template.marko/subscribe/input_thread#1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko/content#5");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/note#6", note);
	_scope($scope0_id, {
		"ClosureScopes:input_msg/8": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_msg__closures,
		"ClosureScopes:note/9": $note__closures,
		"ClosureScopes:input_thread/7": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_thread__closures
	}, "__tests__/template.marko", 0);
	_resume_branch($scope0_id);
}, 1);
