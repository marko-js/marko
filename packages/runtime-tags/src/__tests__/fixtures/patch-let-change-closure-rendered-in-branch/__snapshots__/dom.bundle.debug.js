// template.marko
const $template = "<button class=mode>mode</button><p>A <!> B <!></p><!><!>";
const $walks = " bDb%c%l%c";
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#6", "count/3", ($scope) => _text($scope["#text/2"], $scope.count));
const $if_content__handler = /*@__PURE__*/ _register("__tests__/template.marko/setup/handler#7", /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => {
	_text($scope["#text/0"], typeof $scope._.handler);
	$if_content__count($scope, 0, $scope._.handler);
}));
const $if_content__setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__handler._($scope);
	$if_content__setup__script($scope);
};
const $handler3 = /*@__PURE__*/ _const("handler", $if_content__handler);
const $mode = /*@__PURE__*/ _fill("__tests__/template.marko/fill/mode#4", /*@__PURE__*/ _fill_let("mode/7", ($scope) => $handler3($scope, $scope.mode === "a" ? $handler($scope) : $handler2($scope))));
const $lastA = _let("lastA/8", ($scope) => _text($scope["#text/1"], $scope.lastA));
const $lastB = _let("lastB/9", ($scope) => _text($scope["#text/2"], $scope.lastB));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$mode($scope, "b");
}));
function $setup($scope) {
	$mode($scope, "a");
	$lastA($scope, 0);
	$lastB($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/3", "<i> </i><button class=inc> </button>", "D l D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $handler2 = ($scope) => (n) => {
	$lastB($scope, n);
};
const $handler = ($scope) => (n) => {
	$lastA($scope, n);
};
_resumed["__tests__/template.marko/fn/$handler2#1"] = $handler2;
_resumed["__tests__/template.marko/fn/$handler#0"] = $handler;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
