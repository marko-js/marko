// tags/check-box.marko
const $template$2 = "<input type=checkbox>";
const $walks$2 = " b";
const $setup$2 = [[], ["__tests__/tags/check-box.marko/effect/input#0"]];
_shells({ "__tests__/tags/check-box.marko": "__tests__/tags/check-box.marko !__tests__/tags/check-box.marko/effect/input#0; ;<input type=checkbox>" });
var check_box_default = _template("__tests__/tags/check-box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input type=checkbox${_attrs_partial(input, { type: 1 }, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/check-box.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/check-box.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:11"],
		"EventAttributes:#input/0": ["...input", "1:11"]
	});
});

// tags/text-field.marko
const $template$1 = "<input>";
const $walks$1 = " b";
const $setup$1 = [[], ["__tests__/tags/text-field.marko/effect/input#0"]];
_shells({ "__tests__/tags/text-field.marko": "__tests__/tags/text-field.marko !__tests__/tags/text-field.marko/effect/input#0; ;<input>" });
var text_field_default = _template("__tests__/tags/text-field.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input, "#input/0", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0")}`);
	_script($scope0_id, "__tests__/tags/text-field.marko/effect/input#0");
	_scope($scope0_id, {}, "__tests__/tags/text-field.marko", 0, {
		"ControlledHandler:#input/0": ["...input", "1:11"],
		"EventAttributes:#input/0": ["...input", "1:11"]
	});
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<form>${_w0}${_w1}</form><p><!> <!></p>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}&lD%c%l`)(" b", " b");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$2],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `D/${_w0}&/${_w1}&lD%c%l`)(" b", " b")};${((_w0, _w1) => `<form>${_w0}${_w1}</form><p><!> <!></p>`)($template$2, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_error = _write_if($scope0_reason, 2), $fg__input_error = _filled_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let on = input.post.on;
	let title = input.post.title;
	_html("<form>");
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	check_box_default({
		name: "on",
		title: input.error,
		checked: on,
		checkedChange: _resume_scoped((_new_on) => on = _new_on, "__tests__/template.marko/fn/$checkedChange#0", $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason(6);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	text_field_default({
		name: "title",
		placeholder: input.error,
		value: title,
		valueChange: _resume_scoped((_new_title) => title = _new_title, "__tests__/template.marko/fn/$valueChange#1", $scope0_id)
	});
	_patch_child_end();
	_html(`</form><p>${_text_mark($scope0_id, "#text/2", String(on))} ${_text_mark($scope0_id, "#text/3", title, 2)}</p>`);
	!$cg__input_error && _patch_render($scope0_id, "__tests__/template.marko/setup/input_error+on#4", $fg__input_error && "input_error");
	!$cg__input_error && _patch_render($scope0_id, "__tests__/template.marko/setup/input_error+title#5", $fg__input_error && "input_error");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/on#2", on);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko/fill/title#3", title);
	_scope($scope0_id, {
		input_error: input.error,
		on: $wi__input_error && on,
		title: $wi__input_error && title,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_error: ["input.error"],
		on: "1:6",
		title: "2:6"
	}) || $fg__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_error", input.error, !_server_guard($scope0_reason, 2));
}, 1);
