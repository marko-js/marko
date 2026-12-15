// template.marko
const $template = "<button>go</button>";
const $walks = " b";
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/5", ($scope) => $go($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#5/action", ($scope) => $scope.$goFn);
const $goFn2 = /*@__PURE__*/ _const("$goFn", ($scope) => $pattern2($scope, $scope.$goFn));
const $input_fn = $goFn2;
const $go = /*@__PURE__*/ _const("go");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.go();
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_fn($scope, input.fn);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);
