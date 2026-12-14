// template.marko
const $template = "<form><input type=checkbox class=left><!></form>";
const $walks = "D b%l";
const $for_content__input_size__OR__size = /*@__PURE__*/ _or(3, ($scope) => _attr_input_checkedValue_default($scope, "#input/0", $scope._.input_size, $scope.size), "__tests__/template.marko_1_input_size#0:5_size#2/setup");
const $for_content__input_size = /*@__PURE__*/ _for_closure("#text/1", $for_content__input_size__OR__size, 6);
const $for_content__setup = $for_content__input_size;
const $for_content__size = /*@__PURE__*/ _const("size", $for_content__input_size__OR__size);
const $for_content__$params = $for_content__size;
const $input_on = /*@__PURE__*/ _const("input_on", ($scope) => _attr_input_checked_default($scope, "#input/0", $scope.input_on));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<input type=radio name=size>", " ", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [[
		"s",
		"m",
		"l"
	]]);
}
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_size($scope, input.size);
};
const $input_size = /*@__PURE__*/ _const("input_size", $for_content__input_size);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
