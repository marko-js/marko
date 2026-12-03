// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $all = /*@__PURE__*/ _const("all", ($scope) => _text($scope["#text/1"], $scope.all.go?.pending ? "going" : "idle"));
const $go = _action_resume(/*@__PURE__*/ _let("go/2", ($scope) => $all($scope, { go: $scope.go })), "go/2", 0, 1, "__tests__/template.marko_0_go#2/action");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$scope.all.go();
}));
function $setup($scope) {
	$go($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
