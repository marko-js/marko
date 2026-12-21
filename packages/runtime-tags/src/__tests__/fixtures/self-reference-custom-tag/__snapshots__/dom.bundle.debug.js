// template.marko
const $Child_content__walks = " b";
const $Child_content__template = "<button></button>";
const $template = $Child_content__template;
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&`)($Child_content__walks);
const $Child_content__$el_getter = _el_resume("__tests__/template.marko/getter/$el#0", "#button/0");
const $Child_content__input_onClick__script = _script("__tests__/template.marko/effect/input_onClick#3", ($scope) => _on($scope["#button/0"], "click", $scope.input_onClick));
const $Child_content__input_onClick = /*@__PURE__*/ _const("input_onClick", $Child_content__input_onClick__script);
const $Child_content__setup = ($scope) => _return($scope, $Child_content__$el_getter($scope));
const $Child_content__$params = ($scope, $params2) => $Child_content__input($scope, $params2[0]);
const $Child_content__input = ($scope, input) => $Child_content__input_onClick($scope, input.onClick);
const $foo = /*@__PURE__*/ _const("foo");
function $setup($scope) {
	$Child_content__setup($scope["#childScope/0"]);
	$Child_content__input_onClick($scope["#childScope/0"], $onClick($scope));
	_var($scope, "#childScope/0", $foo);
}
const $onClick = ($scope) => function() {
	$scope.foo().innerHTML = "clicked";
};
_resumed["__tests__/template.marko/fn/$onClick#1"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
