// tags/card.marko
const $template$1 = "<button>toggle</button><!><!>";
const $walks$1 = " b%c";
const $if_content__input_n = /*@__PURE__*/ _register("__tests__/tags/card.marko/setup/input_n#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.input_n)));
const $if_content__setup = $if_content__input_n;
const $if = /*@__PURE__*/ _if("#text/1", "<p><b>yes</b> <!></p>", "Dc%", $if_content__setup);
const $n = /*@__PURE__*/ _fill("__tests__/tags/card.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/5", ($scope) => $if($scope, $scope.n ? 0 : 1)));
const $input_n$1 = /*@__PURE__*/ _const("input_n", ($scope) => {
	$n($scope, $scope.input_n);
	$if_content__input_n($scope);
});
const $setup__script$1 = _script("__tests__/tags/card.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, !$scope.n);
}));
const $setup$1 = $setup__script$1;
const $input$1 = ($scope, input) => $input_n$1($scope, input.n);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<button> </button><main><!></main>";
const $walks = " D lD%l";
const $c = /*@__PURE__*/ _fill("__tests__/template.marko/fill/c#1", /*@__PURE__*/ _fill_let("c/8", ($scope) => _text($scope["#text/1"], $scope.c)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$c($scope, +$scope.c + 1);
}));
function $setup($scope) {
	$c($scope, 0);
	$setup__script($scope);
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2");
const $input_on__OR__input_n = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_n#2", 7, ($scope) => $dynamicTag($scope, $scope.input_on ? card_default : "div", ($_) => ({ n: $scope.input_n })));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_on__OR__input_n);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_n($scope, input.n);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
