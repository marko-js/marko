// tags/static-form.marko
const $template$2 = "<form method=POST action=/static><input name=static></form>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/static-form.marko": "__tests__/tags/static-form.marko,<form method=POST action=/static><input name=static></form>" });
var static_form_default = _template("__tests__/tags/static-form.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<form method=POST action=/static><input name=static></form>");
});

// tags/step-note.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/step-note.marko": "__tests__/tags/step-note.marko;D ;<p> </p>" });
var step_note_default = _template("__tests__/tags/step-note.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "#text/0", input.step, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/tags/step-note.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<form method=POST action=/main><input name=main></form><!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l%b/${_w0}&`)("D l");
const $setup = [
	[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#4"]],
	[],
	["#childScope/2>", $setup$1]
];
_shells({
	"__tests__/template.marko/shell#4": [[
		["__tests__/template.marko/subscribe/note#2"],
		["__tests__/template.marko/effect#1"],
		["#childScope/2>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `D b l/${_w0}&`)("b")};${/*@__PURE__*/ ((_w0) => `<form method=POST action=/reply><input name=reply><input name=note></form>${_w0}`)($template$2)}`],
	"__tests__/template.marko": [$setup, `;${((_w0) => `D l%b/${_w0}&`)("D l")};${((_w0) => `<form method=POST action=/main><input name=main></form><!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_main = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $note__closures = new Set();
	let note = input.note;
	_html(`<form method=POST action=/main><input${_attr_input_value($scope0_id, "#input/0", input.main, 0, 1, $scope0_reason, 1)} name=main>${_el_mark($scope0_id, "#input/0", $wg__input_main)}</form>`);
	_await($scope0_id, "#text/1", input.thread, (thread) => {
		const $scope1_id = _scope_id();
		_html(`<form method=POST action=/reply><input${_attr_input_value($scope1_id, "#input/0", thread, 0, 1, $scope0_reason, 2)} name=reply>${_el_mark($scope1_id, "#input/0", _write_guard($scope0_reason, 2))}<input${_attr_input_value($scope1_id, "#input/1", note, _resume_scoped((_new_note) => note = _new_note, "__tests__/template.marko/fn/$valueChange#0", $scope1_id))} name=note>${_el_mark($scope1_id, "#input/1")}</form>`);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 0);
		static_form_default({});
		_patch_child_end();
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_subscribe($note__closures, _scope($scope1_id, { "#childScope/2": _existing_scope($childScope) }, "__tests__/template.marko", "5:2", { "ControlledHandler:#input/1": ["valueChange"] }), "__tests__/template.marko/subscribe/note#2");
	}, 1, 0, 1, $scope0_reason, 2);
	_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/2", 1);
	step_note_default({ step: input.step });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/note#3", note);
	_scope($scope0_id, {
		"ClosureScopes:note/10": $note__closures,
		"#childScope/2": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0);
	$wg__input_main || _resume_branch($scope0_id);
}, 1);
