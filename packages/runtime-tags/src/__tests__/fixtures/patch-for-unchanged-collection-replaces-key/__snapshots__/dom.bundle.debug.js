// template.marko
const $template = "<main></main>";
const $walks = " b";
const $for_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#1", /*@__PURE__*/ _for_closure("#main/0", ($scope) => _text($scope["#text/1"], $scope._.input_title), 4));
const $for_content__setup = ($scope) => {
	$for_content__input_title._($scope);
	_text($scope["#text/0"], $scope["#LoopKey"]);
};
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_attr_class($scope["#main/0"], $scope.input_title);
	$for_content__input_title($scope);
});
const $for = /*@__PURE__*/ _for_of("#main/0", "<b><!><!></b>", "D%b%", $for_content__setup);
function $setup($scope) {
	$for($scope, [globalThis.__PATCH_LOOP_KEYS__, (item) => item]);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
