// template.marko
const $template = "<form><input type=checkbox><select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select><!></form><p><!> <!> <!></p>";
const $walks = "D b b%lD%c%c%l";
const $setup = [[], ["__tests__/template.marko/effect#3"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#3;D b b%lD%c%c%;<form><input type=checkbox><select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select><!></form><p><!> <!> <!></p>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 __tests__/template.marko/setup/size+value#7!__tests__/template.marko/effect#4; ;<input type=radio name=size>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_on = _client_guard($scope0_reason, 0), $cg__input_sort = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let on = input.on;
	let sort = input.sort;
	let size = input.size;
	_html(`<form><input${_attr_input_checked($scope0_id, "#input/0", on, _resume_scoped((_new_on) => on = _new_on, "__tests__/template.marko/fn/$checkedChange#0", $scope0_id), 3, $cg__input_on << 1, 0)} type=checkbox>${_el_mark($scope0_id, "#input/0")}`);
	_attr_select_value($scope0_id, "#select/1", sort, _resume_scoped((_new_sort) => sort = _new_sort, "__tests__/template.marko/fn/$valueChange#1", $scope0_id), () => {
		_html(`<select><option${_attr_option_value("new")}>New</option><option${_attr_option_value("old")}>Old</option><option${_attr_option_value("top")}>Top</option></select>`);
	}, 3, $cg__input_sort << 1, 0);
	_html(_el_mark($scope0_id, "#select/1"));
	_for_of([
		"s",
		"m",
		"l"
	], (value) => {
		const $scope1_id = _scope_id();
		_html(`<input${_attr_input_checkedValue($scope1_id, "#input/0", size, _resume_scoped((_new_size) => size = _new_size, "__tests__/template.marko/fn/$checkedValueChange#2", $scope1_id), value)} type=radio name=size>${_el_mark($scope1_id, "#input/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#4");
		_patch_write($scope1_id, "PatchWrite:value", value, 1);
		_scope($scope1_id, {
			value,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "11:4", {
			value: "11:8",
			"ControlledHandler:#input/0": ["checkedValueChange"]
		});
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#6", 0, 0);
	_html(`</form><p>${_text_mark($scope0_id, "#text/3", String(on), 1, $cg__input_on << 1, 0)} ${_text_mark($scope0_id, "#text/4", sort, 2, $cg__input_sort << 1, 0)} ${_text_mark($scope0_id, "#text/5", size, 2)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "__tests__/template.marko/fill/size#5", size);
	_scope($scope0_id, {}, "__tests__/template.marko", 0, {
		"ControlledHandler:#input/0": ["checkedChange"],
		"ControlledHandler:#select/1": ["valueChange"]
	});
}, 1);
