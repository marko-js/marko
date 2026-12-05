// template.marko
const $template = "<a href=/next> </a><form method=POST action=/save><button> </button></form>";
const $walks = " D l E m";
const $pattern3 = _action_resume(/*@__PURE__*/ _let("$pattern/4", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$goPending($scope, $scope.$pattern[1]);
}), 0, 1, "__tests__/template.marko_0_$pattern#4/action");
const $go__script = _script("__tests__/template.marko_0_go#5", ($scope) => _on($scope["#a/0"], "click", $scope.go));
const $go = /*@__PURE__*/ _const("go", $go__script);
const $goPending = /*@__PURE__*/ _const("goPending", ($scope) => _text($scope["#text/1"], $scope.goPending ? "going" : "idle"));
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern2/7", ($scope) => {
	$save($scope, $scope.$pattern2[0]);
	$savePending($scope, $scope.$pattern2[1]);
}), 0, 1, "__tests__/template.marko_0_$pattern2#7/action");
function $setup($scope) {
	$pattern3($scope);
	$pattern4($scope);
}
const $save__script = _script("__tests__/template.marko_0_save#8", ($scope) => _on($scope["#form/2"], "submit", $scope.save));
const $save = /*@__PURE__*/ _const("save", $save__script);
const $savePending = /*@__PURE__*/ _const("savePending", ($scope) => _text($scope["#text/3"], $scope.savePending ? "saving" : "save"));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
