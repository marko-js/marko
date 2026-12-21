// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $if_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#0", "input_title/5", ($scope) => _text($scope["#text/1"], $scope._._.input_title), ($scope) => $scope._._);
const $if_content__setup = ($scope) => {
	$if_content__input_title($scope);
	$if_content__value._($scope);
};
const $if_content__value = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.value));
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<b><!><!></b>", "D%b%", $if_content__setup);
const $await_content__setup = ($scope) => $await_content__if($scope, globalThis.__PATCH_AWAIT_BRANCH_SHOWN__ ? 0 : 1);
const $await_content__value = /*@__PURE__*/ _const("value");
const $await_content__$params = $await_content__value;
const $input_title__closure = /*@__PURE__*/ _closure($if_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => {
	_attr_class($scope["#main/0"], $scope.input_title);
	$input_title__closure($scope);
});
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, resolveAfter(1, 1));
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
