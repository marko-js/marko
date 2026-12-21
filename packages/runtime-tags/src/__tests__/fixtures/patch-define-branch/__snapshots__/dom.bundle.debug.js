// template.marko
const $foo_content__walks = "D l";
const $foo_content__template = "<em> </em>";
const $template = "<!><!><button>+</button>";
const $walks = "b%b b";
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$foo_content__setup($scope["#childScope/0"]);
};
const $foo_content__input_x = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_x#2", "input_x/6", ($scope) => _text($scope["#text/0"], $scope._.input_x), 0, "__tests__/template.marko/subscribers/input_x#4", 0);
const $foo_content__setup = $foo_content__input_x;
const $if = /*@__PURE__*/ _if("#text/0", $foo_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($foo_content__walks), $if_content__setup);
const $s = /*@__PURE__*/ _fill("__tests__/template.marko/fill/s#3", /*@__PURE__*/ _fill_let("s/5", ($scope) => $if($scope, $scope.s ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$s($scope, +$scope.s + 1);
}));
function $setup($scope) {
	$s($scope, 1);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_x($scope, input.x);
const $input_x__closure = /*@__PURE__*/ _closure($foo_content__input_x);
const $input_x = /*@__PURE__*/ _const("input_x", $input_x__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
