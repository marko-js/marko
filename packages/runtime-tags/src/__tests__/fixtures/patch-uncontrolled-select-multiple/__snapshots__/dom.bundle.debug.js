// template.marko
const $template = "<form></form>";
const $walks = " b";
const $for_content__input_picks = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_picks#1", /*@__PURE__*/ _for_closure("#form/0", ($scope) => _attr_select_value_default($scope, "#select/0", $scope._.input_picks), 4));
const $for_content__setup = $for_content__input_picks;
const $for_content__$params = ($scope, name) => _attr_class($scope["#select/0"], name);
const $for = /*@__PURE__*/ _for_of_unkeyed("#form/0", "<select multiple><option value=a>A</option><option value=b>B</option><option value=c>C</option></select>", " ", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [["left", "chosen"]]);
}
const $input = ($scope, input) => $input_picks($scope, input.picks);
const $input_picks = /*@__PURE__*/ _const("input_picks", $for_content__input_picks);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
