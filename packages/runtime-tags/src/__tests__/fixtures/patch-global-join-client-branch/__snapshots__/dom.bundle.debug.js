// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $if_content__input_a__$global_g = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_g#2", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], $scope._.input_a + _debug_global_read($scope.$global, "g"))), "g");
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#3", /*@__PURE__*/ _if_closure("#text/2", 0, $if_content__input_a__$global_g));
const $if_content__setup = $if_content__input_a;
const $if = /*@__PURE__*/ _if("#text/2", "<p>t:<!></p>", "Db%", $if_content__setup);
const $s = /*@__PURE__*/ _fill("__tests__/template.marko/fill/s#1", /*@__PURE__*/ _fill_let("s/6", ($scope) => {
	_text($scope["#text/1"], $scope.s);
	$if($scope, $scope.s % 2 === 1 ? 0 : 1);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$s($scope, +$scope.s + 1);
}));
function $setup($scope) {
	$s($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_a($scope, input.a);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
