// tags/static-form.marko
const $template$1 = "<form method=POST action=/static><input name=static></form>";
const $setup$2 = [[]];
_shells({ b: "b,<form method=POST action=/static><input name=static></form>" });
var static_form_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_html("<form method=POST action=/static><input name=static></form>");
});

// tags/step-note.marko
const $template = "<p> </p>";
const $setup$1 = [[]];
_shells({ c: "c;D ;<p> </p>" });
var step_note_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<p>${_text_mark($scope0_id, "a", input.step, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[["Pb", "a4"]],
	[],
	["c>", $setup$1]
];
_shells({
	a4: [[
		["a2"],
		["a1"],
		["c>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `D b l/${_w0}&`)("b")};${/*@__PURE__*/ ((_w0) => `<form method=POST action=/reply><input name=reply><input name=note></form>${_w0}`)($template$1)}`],
	a: [$setup, `;${((_w0) => `D l%b/${_w0}&`)("D l")};${((_w0) => `<form method=POST action=/main><input name=main></form><!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_main = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $note__closures = /* @__PURE__ */ new Set();
	let note = input.note;
	_html(`<form method=POST action=/main><input${_attr_input_value($scope0_id, "a", input.main, 0, 1, $scope0_reason, 1)} name=main>${_el_mark($scope0_id, "a", $wg__input_main)}</form>`);
	_await($scope0_id, "b", input.thread, (thread) => {
		const $scope1_id = _scope_id();
		_html(`<form method=POST action=/reply><input${_attr_input_value($scope1_id, "a", thread, 0, 1, $scope0_reason, 2)} name=reply>${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 2))}<input${_attr_input_value($scope1_id, "b", note, _resume_scoped((_new_note) => note = _new_note, "a0", $scope1_id))} name=note>${_el_mark($scope1_id, "b")}</form>`);
		const $childScope = _peek_scope_id($scope1_id, "c", 0);
		static_form_default({});
		_patch_child_end();
		_script($scope1_id, "a1");
		_subscribe($note__closures, _scope($scope1_id, { c: _existing_scope($childScope) }), "a2");
	}, 1, 0, 1, 0, $scope0_reason, 2);
	_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	step_note_default({ step: input.step });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", note);
	_scope($scope0_id, {
		k: $note__closures,
		c: _existing_scope($childScope2)
	});
	$wg__input_main || _resume_branch($scope0_id);
}, 1);
