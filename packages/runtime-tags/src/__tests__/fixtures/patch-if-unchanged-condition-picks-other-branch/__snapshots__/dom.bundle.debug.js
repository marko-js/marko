// template.marko
const $template = "<main></main>";
const $walks = " b";
const $if_content__input_title = /*@__PURE__*/ _if_closure("#main/0", 0, ($scope) => _text($scope["#text/0"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:3/setup");
const $if_content__setup = $if_content__input_title;
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_attr_class($scope["#main/0"], $scope.input_title);
	$if_content__input_title($scope);
});
const $if = /*@__PURE__*/ _if("#main/0", "<b> </b>", "D ", $if_content__setup);
function $setup($scope) {
	$if($scope, globalThis.__PATCH_BRANCH_SHOWN__ ? 0 : 1);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
