// template.marko
const $template = "<p> </p><!><!>";
const $walks = "D l%c";
const $if_content__mode__OR__bump = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/0"], $scope._.mode === "a" && $scope.bump()));
const $if_content__mode = /*@__PURE__*/ _register("__tests__/template.marko/setup/mode#6", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__mode__OR__bump));
const $if_content__setup = ($scope) => {
	$if_content__mode._($scope);
	$if_content__handler._($scope);
};
const $if_content__bump = /*@__PURE__*/ _const("bump", $if_content__mode__OR__bump);
const $if_content__count = /*@__PURE__*/ _fill_let_change("__tests__/template.marko/fill/count#5", "count/1", ($scope) => $if_content__bump($scope, $bump($scope)));
const $if_content__handler = /*@__PURE__*/ _register("__tests__/template.marko/setup/handler#7", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__count($scope, 0, $scope._.handler)));
const $handler3 = /*@__PURE__*/ _const("handler", $if_content__handler);
const $mode = _fill_resume("__tests__/template.marko/fill/mode#3", /*@__PURE__*/ _fill_let("mode/5", ($scope) => {
	$handler3($scope, $scope.mode === "a" ? $handler($scope) : $handler2($scope));
	$if_content__mode($scope);
}));
const $last = _let("last/6", ($scope) => _text($scope["#text/0"], $scope.last));
function $setup($scope) {
	$mode($scope, "a");
	$last($scope, 0);
}
const $if = /*@__PURE__*/ _if("#text/1", "<span> </span>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $bump = ($scope) => () => {
	$if_content__count($scope, 1);
	return $scope.count;
};
const $handler2 = ($scope) => (n) => {
	$last($scope, -n);
};
const $handler = ($scope) => (n) => {
	$last($scope, n);
};
_resumed["__tests__/template.marko/fn/$bump#2"] = $bump;
_resumed["__tests__/template.marko/fn/$handler2#1"] = $handler2;
_resumed["__tests__/template.marko/fn/$handler#0"] = $handler;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
