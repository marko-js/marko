// template.marko
const $template = "<form><input type=checkbox><select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select><!></form><p><!> <!> <!></p>";
const $walks = "D b b%lD%c%c%l";
const $for_content__size__OR__value = /*@__PURE__*/ _or(3, ($scope) => _attr_input_checkedValue($scope, "#input/0", $scope._.size, $checkedValueChange($scope), $scope.value), "__tests__/template.marko_1_size#0:13_value#2/setup");
const $for_content__size = /*@__PURE__*/ _for_closure("#text/2", $for_content__size__OR__value, 14);
const $for_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _attr_input_checkedValue_script($scope, "#input/0"));
const $for_content__setup = ($scope) => {
	$for_content__size._($scope);
	$for_content__setup__script($scope);
};
const $for_content__value = /*@__PURE__*/ _const("value", $for_content__size__OR__value);
const $for_content__$params = $for_content__value;
const $on = _let("on/11", ($scope) => {
	_attr_input_checked($scope, "#input/0", $scope.on, $checkedChange($scope));
	_text($scope["#text/3"], String($scope.on));
});
const $input_on = $on;
const $sort = _let("sort/12", ($scope) => {
	_attr_select_value($scope, "#select/1", $scope.sort, $valueChange($scope));
	_text($scope["#text/4"], $scope.sort);
});
const $input_sort = $sort;
const $size = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_size#13/fill", "size/13", ($scope) => {
	_text($scope["#text/5"], $scope.size);
	$for_content__size($scope);
});
const $input_size = $size;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<input type=radio name=size>", " ", $for_content__setup, $for_content__$params);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_attr_input_checked_script($scope, "#input/0");
	_attr_select_value_script($scope, "#select/1");
});
function $setup($scope) {
	$for($scope, [[
		"s",
		"m",
		"l"
	]]);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_sort($scope, input.sort);
	$input_size($scope, input.size);
};
const $checkedValueChange = ($scope) => (_new_size) => $size($scope._, _new_size);
const $checkedChange = ($scope) => (_new_on) => $on($scope, _new_on);
const $valueChange = ($scope) => (_new_sort) => $sort($scope, _new_sort);
_resumed["__tests__/template.marko_1/checkedValueChange"] = $checkedValueChange;
_resumed["__tests__/template.marko_0/checkedChange"] = $checkedChange;
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
