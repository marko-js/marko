// template.marko
const $template = "<p> </p><input>";
const $walks = "D l b";
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/3", ($scope) => {
	$save($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#3/action", ($scope) => $scope.$saveFn, 1);
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern2($scope, $scope.$saveFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#input/1"], "input", function() {
	$scope.save();
}));
function $setup($scope) {
	$saveFn3($scope, $saveFn2);
	$setup__script($scope);
}
const $save = /*@__PURE__*/ _const("save");
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/0"], $scope.pending ? "pending" : "idle"));
function $saveFn2() {
	return new Promise((resolve) => {
		(globalThis.settles ||= []).push(resolve);
	});
}
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
