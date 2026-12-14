// template.marko
const $setup = [[[
	"Ta",
	"a8",
	"",
	"a5"
]]];
_shells({
	a7: "a7 a3!a1;D b lD ;<form method=POST action=/send><input name=msg><input name=note></form><ul> </ul>",
	a8: [[[["Pa", "a7"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_msg__closures = /* @__PURE__ */ new Set();
	const $note__closures = /* @__PURE__ */ new Set();
	const $input_thread__closures = /* @__PURE__ */ new Set();
	let note = input.note;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.thread, (thread) => {
			const $scope2_id = _scope_id();
			_html(`<form method=POST action=/send><input${_attr_input_value($scope2_id, "a", input.msg, 0, 1, $scope0_reason, 2)} name=msg>${_el_mark($scope2_id, "a", _write_guard($scope0_reason, 2))}<input${_attr_input_value($scope2_id, "b", note, _resume_scoped((_new_note) => note = _new_note, "a0", $scope2_id))} name=note>${_el_mark($scope2_id, "b")}</form><ul>${_text_mark($scope2_id, "c", thread, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</ul>`);
			_script($scope2_id, "a1");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a2", $cg__input_msg);
			_subscribe($note__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_msg__closures, _scope($scope2_id, {}), $cg__input_msg && "a2"), "a3");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a4", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_thread__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a4", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, void 0, "a5");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a6", note);
	_scope($scope0_id, {
		i: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_msg__closures,
		j: $note__closures,
		h: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_thread__closures
	});
	_resume_branch($scope0_id);
}, 1);
