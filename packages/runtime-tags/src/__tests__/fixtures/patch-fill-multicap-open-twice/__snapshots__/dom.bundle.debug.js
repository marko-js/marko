// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__fmt = /*@__PURE__*/ _register("__tests__/template.marko/setup/fmt#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.fmt())));
const $if_content__setup = $if_content__fmt;
const $fmt2 = /*@__PURE__*/ _const("fmt", $if_content__fmt);
const $input_a__OR__input_b = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_a+input_b#3", 6, ($scope) => $fmt2($scope, $fmt($scope)));
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__OR__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_a__OR__input_b);
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/8", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $fmt = ($scope) => () => $scope.input_a + ":" + $scope.input_b;
_resumed[_filled_id("__tests__/template.marko/fn/$fmt#0 input_a input_b")] = $fmt;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
