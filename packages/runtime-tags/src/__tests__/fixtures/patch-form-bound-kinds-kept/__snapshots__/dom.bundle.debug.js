// template.marko
const $template = "<form><input type=checkbox><select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select><!></form><p><!> <!> <!></p>";
const $walks = "D b b%lD%c%c%l";
const $for_content__size__OR__value = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/size+value#7", 3, ($scope) => _attr_input_checkedValue($scope, "#input/0", $scope._.size, $checkedValueChange($scope), $scope.value));
const $for_content__size = /*@__PURE__*/ _for_closure("#text/2", $for_content__size__OR__value, 14);
const $for_content__setup__script = _script("__tests__/template.marko/effect#4", ($scope) => _attr_input_checkedValue_script($scope, "#input/0"));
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
const $size = /*@__PURE__*/ _fill("__tests__/template.marko/fill/size#5", /*@__PURE__*/ _fill_let("size/13", ($scope) => {
	_text($scope["#text/5"], $scope.size);
	$for_content__size($scope);
}));
const $input_size = $size;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<input type=radio name=size>", " ", $for_content__setup, $for_content__$params);
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => {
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
_resumed["__tests__/template.marko/fn/$checkedValueChange#2"] = $checkedValueChange;
_resumed["__tests__/template.marko/fn/$checkedChange#0"] = $checkedChange;
_resumed["__tests__/template.marko/fn/$valueChange#1"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
