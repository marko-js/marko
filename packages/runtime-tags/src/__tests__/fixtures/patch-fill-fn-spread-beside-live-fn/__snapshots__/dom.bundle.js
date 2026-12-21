// tags/card/index.marko
const $template = "<em> </em>";
const $input = ($scope, input) => _text($scope.a, input.fn("x"));

// template.marko
const $if_content__chars = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input($scope.a, { fn: $scope._.g })));
const $if_content__setup = ($scope) => {
	$if_content__chars._($scope);
	$if_content__items._($scope);
	$if_content__tag._($scope);
};
const $if_content__items = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input($scope.b, { fn: $scope._.i })));
const $if_content__tag = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input($scope.c, { fn: $scope._.j })));
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}${_w2}`)($template, $template, $template), /*@__PURE__*/ ((_w0, _w1, _w2) => `/${_w0}&/${_w1}&/${_w2}&`)("D l", "D l", "D l"), $if_content__setup);
const $show = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(10, ($scope) => $if($scope, $scope.k ? 0 : 1)));
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$show($scope, !$scope.k);
}));
const $chars = ($scope) => (s) => s + ":" + $scope.e;
const $items = ($scope) => (s) => s + "=" + $scope.e;
const $tag = ($scope) => (s) => s + "#" + $scope.e;
_resumed[_filled_id("a0 e")] = $chars;
_resumed[_filled_id("a1 e")] = $items;
_resumed[_filled_id("a2 e")] = $tag;
