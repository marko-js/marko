// template.marko
const $template = "<a href=/next> </a><form method=POST action=/save><button> </button></form>";
const $walks = " D l E m";
const $go__script = _script("__tests__/template.marko_0_go#4", ($scope) => _on($scope["#a/0"], "click", $scope.go));
const $go = _action_resume(/*@__PURE__*/ _let("go/4", ($scope) => {
	$go_pending($scope, $scope.go?.pending);
	$go__script($scope);
}), "go/4", 0, ($_) => $go_pending, "__tests__/template.marko_0_go#4/action");
const $go_pending = /*@__PURE__*/ _const("go_pending", ($scope) => _text($scope["#text/1"], $scope.go_pending ? "going" : "idle"));
const $save__script = _script("__tests__/template.marko_0_save#6", ($scope) => _on($scope["#form/2"], "submit", $scope.save));
const $save = _action_resume(/*@__PURE__*/ _let("save/6", ($scope) => {
	$save_pending($scope, $scope.save?.pending);
	$save__script($scope);
}), "save/6", 0, ($_) => $save_pending, "__tests__/template.marko_0_save#6/action");
function $setup($scope) {
	$go($scope);
	$save($scope);
}
const $save_pending = /*@__PURE__*/ _const("save_pending", ($scope) => _text($scope["#text/3"], $scope.save_pending ? "saving" : "save"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
