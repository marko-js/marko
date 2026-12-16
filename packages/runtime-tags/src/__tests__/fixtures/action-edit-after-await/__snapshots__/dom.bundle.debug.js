// template.marko
const $template = "<button class=save>Save</button><button class=refresh>Refresh</button><p> </p>";
const $walks = " b bD l";
const $title = /*@__PURE__*/ _draft("title/3", ($scope) => _text($scope["#text/2"], $scope.title));
const $pattern3 = _action_resume(/*@__PURE__*/ _let("$pattern/6", ($scope) => $save($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#6/action", ($scope) => $scope.$saveFn);
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern3($scope, $scope.$saveFn));
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern2/9", ($scope) => $refresh($scope, $scope.$pattern2[0])), "__tests__/template.marko_0_$pattern2#9/action", ($scope) => $scope.$refreshFn);
const $refreshFn3 = /*@__PURE__*/ _const("$refreshFn", ($scope) => $pattern4($scope, $scope.$refreshFn));
function $setup($scope) {
	$title($scope, "original");
	$saveFn3($scope, $saveFn2($scope));
	$refreshFn3($scope, $refreshFn2);
}
const $save__script = _script("__tests__/template.marko_0_save#7", ($scope) => _on($scope["#button/0"], "click", $scope.save));
const $save = /*@__PURE__*/ _const("save", $save__script);
const $refresh__script = _script("__tests__/template.marko_0_refresh#10", ($scope) => _on($scope["#button/1"], "click", $scope.refresh));
const $refresh = /*@__PURE__*/ _const("refresh", $refresh__script);
const $saveFn2 = ($scope) => async () => {
	$title($scope, "saving");
	await new Promise((resolve) => {
		globalThis.saved = resolve;
	});
	$title($scope, "edited");
};
function $refreshFn2() {
	return new Promise((resolve) => {
		globalThis.refreshed = resolve;
	});
}
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
_resumed["__tests__/template.marko_0/refreshFn2"] = $refreshFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
