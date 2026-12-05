// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/5", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), 0, 1, "__tests__/template.marko_0_$pattern#5/action");
const $input_auto__OR__go__script = _script("__tests__/template.marko_0_input_auto#4_go#6", ($scope) => {
	console.log("effect");
	if ($scope.input_auto) $scope.go();
});
const $input_auto__OR__go = /*@__PURE__*/ _or(7, $input_auto__OR__go__script);
const $go__script = _script("__tests__/template.marko_0_go#6", ($scope) => _on($scope["#a/0"], "click", $scope.go));
const $go = /*@__PURE__*/ _const("go", ($scope) => {
	$input_auto__OR__go($scope);
	$go__script($scope);
});
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "going" : "idle"));
const $setup = $pattern2;
const $input_auto = /*@__PURE__*/ _const("input_auto", $input_auto__OR__go);
const $input = ($scope, input) => $input_auto($scope, input.auto);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
