// template.marko
const $template = "<output id=out> </output><button class=call>call</button>";
const $walks = "D l b";
const $n__OR__get = /*@__PURE__*/ _or(7, ($scope) => _text($scope["#text/0"], $scope.get() + $scope.n));
const $n = /*@__PURE__*/ _let("n/5", $n__OR__get);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $get2 = /*@__PURE__*/ _const("get", $n__OR__get);
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $get2($scope, $get($scope)));
const $input = ($scope, input) => $input_title($scope, input.title);
const $get = ($scope) => () => "v:" + $scope.input_title;
_resumed["__tests__/template.marko/fn/$get#0"] = $get;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
