// tags/check-box.marko
const $template$1 = "<input type=checkbox>";
const $setup$2 = [[], ["b0"]];
_shells({ b: "b !b0; ;<input type=checkbox>" });
var check_box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input type=checkbox${_attrs_partial(input, { type: 1 }, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, {});
});

// tags/text-field.marko
const $template = "<input>";
const $setup$1 = [[], ["c0"]];
_shells({ c: "c !c0; ;<input>" });
var text_field_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<input${_attrs(input, "a", $scope0_id, "input", 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$2],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `D/${_w0}&/${_w1}&lD%c%l`)(" b", " b")};${((_w0, _w1) => `<form>${_w0}${_w1}</form><p><!> <!></p>`)($template$1, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_error = _write_if($scope0_reason, 2), $fg__input_error = _filled_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let on = input.post.on;
	let title = input.post.title;
	_html("<form>");
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	check_box_default({
		name: "on",
		title: input.error,
		checked: on,
		checkedChange: _resume_scoped((_new_on) => on = _new_on, "a0", $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason(6);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	text_field_default({
		name: "title",
		placeholder: input.error,
		value: title,
		valueChange: _resume_scoped((_new_title) => title = _new_title, "a1", $scope0_id)
	});
	_patch_child_end();
	_html(`</form><p>${_text_mark($scope0_id, "c", String(on))} ${_text_mark($scope0_id, "d", title, 2)}</p>`);
	!$cg__input_error && _patch_render($scope0_id, "a2", $fg__input_error && "j");
	!$cg__input_error && _patch_render($scope0_id, "a3", $fg__input_error && "j");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a4", on);
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "a5", title);
	_scope($scope0_id, {
		j: input.error,
		k: $wi__input_error && on,
		m: $wi__input_error && title,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	}) || $fg__input_error && _patch_write($scope0_id, "xj", input.error, !_server_guard($scope0_reason, 2));
}, 1);
