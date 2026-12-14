// template.marko
_shells({ a: "a !; bD ;<input><p> </p>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_rest = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let text = "init";
	_html(`<input${_attrs({
		value: text,
		valueChange: _resume_scoped((_new_text) => text = _new_text, "a0", $scope0_id),
		...input.rest
	}, "a", $scope0_id, "input")}>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", text)}</p>`);
	_script($scope0_id, "a1");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a2", $fg__input_rest && "e");
	_patch_let($scope0_id, "a3", text);
	_scope($scope0_id, {
		e: input.rest,
		f: _write_if($scope0_reason, 0) && text
	}) || $fg__input_rest && _patch_write($scope0_id, "xe", input.rest, !_server_guard($scope0_reason, 0));
}, 1);
