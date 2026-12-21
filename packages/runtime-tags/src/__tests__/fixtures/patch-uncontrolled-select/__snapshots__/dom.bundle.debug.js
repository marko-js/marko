// template.marko
const $template = "<form></form>";
const $walks = " b";
const $for_content__input_sort = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_sort#1", /*@__PURE__*/ _for_closure("#form/0", ($scope) => _attr_select_value_default($scope, "#select/0", $scope._.input_sort), 4));
const $for_content__setup = $for_content__input_sort;
const $for_content__$params = ($scope, name) => _attr_class($scope["#select/0"], name);
const $for = /*@__PURE__*/ _for_of_unkeyed("#form/0", "<select><option value=new>New</option><option value=old>Old</option><option value=top>Top</option></select>", " ", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [["left", "chosen"]]);
}
const $input = ($scope, input) => $input_sort($scope, input.sort);
const $input_sort = /*@__PURE__*/ _const("input_sort", $for_content__input_sort);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
