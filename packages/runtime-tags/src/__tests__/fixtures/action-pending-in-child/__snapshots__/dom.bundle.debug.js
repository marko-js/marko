// tags/child.marko
const $template$1 = "<a href=/next> </a>";
const $walks$1 = " D l";
const $setup$1 = ($_) => {};
const $input_go__script = _script("__tests__/tags/child.marko_0_input_go#4", ($scope) => _on($scope["#a/0"], "click", $scope.input_go));
const $input_go = /*@__PURE__*/ _const("input_go", $input_go__script);
const $input_pending = ($scope, input_pending) => _text($scope["#text/1"], input_pending ? "going" : "idle");
const $input = ($scope, input) => {
	$input_go($scope, input.go);
	$input_pending($scope, input.pending);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/2", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#2/action", ($scope) => $scope.$goFn, 1);
const $goFn3 = /*@__PURE__*/ _const("$goFn", ($scope) => $pattern2($scope, $scope.$goFn));
function $setup($scope) {
	$goFn3($scope, $goFn2);
}
const $go = /*@__PURE__*/ _const("go", ($scope) => $input_go($scope["#childScope/0"], $scope.go));
const $pending = /*@__PURE__*/ _const("pending", ($scope) => $input_pending($scope["#childScope/0"], $scope.pending));
function $goFn2() {
	return new Promise(() => {});
}
_resumed["__tests__/template.marko_0/goFn2"] = $goFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
