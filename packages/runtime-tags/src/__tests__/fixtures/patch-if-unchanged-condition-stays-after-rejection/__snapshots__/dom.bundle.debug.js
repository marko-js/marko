// template.marko
const $template = "<main></main>";
const $walks = " b";
const $else_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#3", /*@__PURE__*/ _if_closure("#main/0", 1, ($scope) => _text($scope["#text/0"], $scope._.input_title)));
const $else_content__setup = $else_content__input_title;
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#1", /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_title)));
const $if_content__setup = $if_content__input_title;
const $if = /*@__PURE__*/ _if("#main/0", "<b> </b>", "D ", $if_content__setup, "<i> </i>", "D ", $else_content__setup);
function $setup($scope) {
	$if($scope, globalThis.__PATCH_BRANCH_STAYS__ ? 0 : 1);
}
const $input = ($scope, input) => $input_title($scope, input.title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	$if_content__input_title($scope);
	$else_content__input_title($scope);
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
