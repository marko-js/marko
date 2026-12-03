// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $input_auto__OR__go__script = _script("__tests__/template.marko_0_input_auto#4_go#5", ($scope) => {
	console.log("effect");
	if ($scope.input_auto) $scope.go();
});
const $input_auto__OR__go = /*@__PURE__*/ _or(6, $input_auto__OR__go__script);
const $go__script = _script("__tests__/template.marko_0_go#5", ($scope) => _on($scope["#a/0"], "click", $scope.go));
const $go = _action_resume(/*@__PURE__*/ _let("go/5", ($scope) => {
	$go_pending($scope, $scope.go?.pending);
	$input_auto__OR__go($scope);
	$go__script($scope);
}), "go/5", 0, ($_) => $go_pending, "__tests__/template.marko_0_go#5/action");
const $go_pending = /*@__PURE__*/ _const("go_pending", ($scope) => _text($scope["#text/1"], $scope.go_pending ? "going" : "idle"));
const $setup = $go;
const $input_auto = /*@__PURE__*/ _const("input_auto", $input_auto__OR__go);
const $input = ($scope, input) => $input_auto($scope, input.auto);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
