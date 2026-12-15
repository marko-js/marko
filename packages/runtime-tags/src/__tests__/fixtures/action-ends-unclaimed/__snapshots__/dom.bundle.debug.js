// template.marko
const $template = "<p> </p><a href=/next>link</a><form action=/next><button>submit</button></form>";
const $walks = "D l b b";
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/3", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#3/action", 0, 1);
const $go__script = _script("__tests__/template.marko_0_go#4", ($scope) => {
	_on($scope["#a/1"], "click", $scope.go);
	_on($scope["#form/2"], "submit", $scope.go);
});
const $go = /*@__PURE__*/ _const("go", $go__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/0"], $scope.pending ? "pending" : "idle"));
const $setup = $pattern2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
