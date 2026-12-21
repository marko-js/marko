// template.marko
const $template = "<button class=on>on</button><p>A <!></p><!><!>";
const $walks = " bDb%l%c";
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#5", "count/2", ($scope) => _text($scope["#text/1"], $scope.count));
const $if_content__handler = /*@__PURE__*/ _register("__tests__/template.marko/setup/handler#6", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__count($scope, 0, $scope._.handler)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__handler._($scope);
	$if_content__setup__script($scope);
};
const $handler2 = /*@__PURE__*/ _const("handler", $if_content__handler);
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#3", /*@__PURE__*/ _fill_let("on/6", ($scope) => $handler2($scope, $scope.on ? $handler($scope) : undefined)));
const $lastA = _let("lastA/7", ($scope) => _text($scope["#text/1"], $scope.lastA));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$on($scope, true);
}));
function $setup($scope) {
	$on($scope, false);
	$lastA($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", "<button class=inc> </button>", " D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed["__tests__/template.marko/fn/$handler#0"] = $handler;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
