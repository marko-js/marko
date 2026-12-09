// template.marko
const $template = "<main></main>";
const $walks = " b";
const $for_content__input_title = /*@__PURE__*/ _for_closure("#main/0", ($scope) => _text($scope["#text/1"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:3/setup", 4);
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
