// tags/child.marko
const $template$1 = "<a href=/next> </a>";
const $walks$1 = " D l";
const $setup$1 = ($_) => {};
const $input_go__script = _script("__tests__/tags/child.marko_0_input_go#4", ($scope) => _on($scope["#a/0"], "click", $scope.input_go));
const $input_go = /*@__PURE__*/ _const("input_go", ($scope) => {
	_text($scope["#text/1"], $scope.input_go?.pending ? "going" : "idle");
	$input_go__script($scope);
});
const $input = ($scope, input) => $input_go($scope, input.go);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $go = _action_resume(/*@__PURE__*/ _let("go/1", ($scope) => $input_go($scope["#childScope/0"], $scope.go)), "go/1", 0, 1, "__tests__/template.marko_0_go#1/action");
const $setup = $go;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
