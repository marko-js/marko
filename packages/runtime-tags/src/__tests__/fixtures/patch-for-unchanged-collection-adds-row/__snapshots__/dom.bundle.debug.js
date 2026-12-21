// template.marko
const $template = "<main></main>";
const $walks = " b";
const $for_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#1", /*@__PURE__*/ _for_closure("#main/0", ($scope) => _text($scope["#text/1"], $scope._.input_title), 4));
const $for_content__setup = $for_content__input_title;
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_attr_class($scope["#main/0"], $scope.input_title);
	$for_content__input_title($scope);
});
const $for = /*@__PURE__*/ _for_of_unkeyed("#main/0", "<b><!><!></b>", "D%b%", $for_content__setup, $for_content__$params);
function $setup($scope) {
	$for($scope, [globalThis.__PATCH_LOOP_ITEMS__]);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
