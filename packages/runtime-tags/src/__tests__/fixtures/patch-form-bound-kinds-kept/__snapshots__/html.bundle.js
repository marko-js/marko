// template.marko
_shells({
	a: "a !a5;D b b%lD%c%c%;<form><input type=checkbox><select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select><!></form><p><!> <!> <!></p>",
	a4: "a4 a7!a3; ;<input type=radio name=size>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_on = _client_guard($scope0_reason, 0), $cg__input_sort = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let on = input.on;
	let sort = input.sort;
	let size = input.size;
	_html(`<form><input${_attr_input_checked($scope0_id, "a", on, _resume_scoped((_new_on) => on = _new_on, "a0", $scope0_id), 3, $cg__input_on << 1, 0)} type=checkbox>${_el_mark($scope0_id, "a")}`);
	_attr_select_value($scope0_id, "b", sort, _resume_scoped((_new_sort) => sort = _new_sort, "a1", $scope0_id), () => {
		_html(`<select><option${_attr_option_value("new")}>New</option><option${_attr_option_value("old")}>Old</option><option${_attr_option_value("top")}>Top</option></select>`);
	}, 3, $cg__input_sort << 1, 0);
	_html(_el_mark($scope0_id, "b"));
	_for_of([
		"s",
		"m",
		"l"
	], (value) => {
		const $scope1_id = _scope_id();
		_html(`<input${_attr_input_checkedValue($scope1_id, "a", size, _resume_scoped((_new_size) => size = _new_size, "a2", $scope1_id), value)} type=radio name=size>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a3");
		_patch_write($scope1_id, "wc", value, 1);
		_scope($scope1_id, {
			c: value,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a4", 0, 0);
	_html(`</form><p>${_text_mark($scope0_id, "d", String(on), 1, $cg__input_on << 1, 0)} ${_text_mark($scope0_id, "e", sort, 2, $cg__input_sort << 1, 0)} ${_text_mark($scope0_id, "f", size, 2)}</p>`);
	_script($scope0_id, "a5");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "a6", size);
	_scope($scope0_id, {});
}, 1);
