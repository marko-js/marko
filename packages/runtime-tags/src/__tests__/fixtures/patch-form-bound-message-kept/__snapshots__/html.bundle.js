// tags/session-value.marko
const $setup$3 = [[]];
_shells({ c: "c !," });
_stateful_return("c");
var session_value_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.value;
	const $return = value;
	const $valueChange2 = _patch_bind($scope0_id, "wU", _resume_scoped(function(next) {
		value = next;
	}, "c0", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "c1", value);
	_scope($scope0_id, { U: $valueChange2 });
	_resume_branch($scope0_id);
	return $return;
});

// tags/draft-value.marko
const $setup$2 = [[]];
_shells({ b: "b !," });
_stateful_return("b");
var draft_value_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.value;
	const $return = value;
	const $valueChange2 = _patch_bind($scope0_id, "wU", _resume_scoped(function(next) {
		if (next !== void 0) value = next;
	}, "b0", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", value);
	_scope($scope0_id, { U: $valueChange2 });
	_resume_branch($scope0_id);
	return $return;
});

// tags/text-area.marko
const $template = "<textarea></textarea>";
const $setup$1 = [[], ["d0"]];
_shells({ d: "d !d0; ;<textarea></textarea>" });
var text_area_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value__OR__input_valueChange = _unfilled_if($scope0_reason, 0), $fg__input_value = _filled_guard($scope0_reason, 2), $fg__input_valueChange = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html(`<textarea${_attr("name", input.name, $scope0_id, "a", $scope0_reason, 1)}>${_attr_textarea_value($scope0_id, "a", input.value, input.valueChange, 3, $scope0_reason, 0)}</textarea>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "d0");
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "d1", (($fg__input_value ? " e" : "") + ($fg__input_valueChange ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 3) && $ui__input_value__OR__input_valueChange && input.value,
		f: $ui__input_value__OR__input_valueChange && input.valueChange
	}) || ($fg__input_value && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xe", input.value, !_server_guard($scope0_reason, 2)), $fg__input_valueChange && $ui__input_value__OR__input_valueChange && _patch_write($scope0_id, "xf", input.valueChange, !_server_guard($scope0_reason, 3)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$3],
	["c>", $setup$2],
	["e>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1, _w2) => `0${_w0}&0${_w1}&D/${_w2}& lD l`)("", "", " b")};${((_w0, _w1, _w2) => `${_w0}${_w1}<form>${_w2}<button>Send</button></form><p> </p>`)("", "", $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let error = session_value_default({ value: input.error });
	_var($scope0_id, "b", $childScope, "a1");
	_patch_child_end();
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1, 1);
	let text = draft_value_default({ value: error && error.text || "" });
	_var($scope0_id, "d", $childScope2, "a2");
	_patch_child_end();
	_html("<form>");
	_set_scope_reason(34);
	const $childScope3 = _peek_scope_id($scope0_id, "e", 2);
	text_area_default({
		name: "text",
		value: text,
		valueChange: _resume_scoped((_new_text) => text = _new_text, "a0", $scope0_id)
	});
	_patch_child_end();
	_html(`<button${_attr("disabled", !text.length)}>Send</button>${_el_mark($scope0_id, "f")}</form><p>${_text_mark($scope0_id, "g", text)}</p>`);
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2),
		e: _existing_scope($childScope3)
	});
}, 1);
