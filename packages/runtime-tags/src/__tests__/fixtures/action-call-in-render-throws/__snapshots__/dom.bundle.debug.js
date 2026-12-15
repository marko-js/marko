// tags/child.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input = ($scope, input) => _text($scope["#text/0"], input.save());
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l");
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/2", ($scope) => $save($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#2/action", ($scope) => $scope.$saveFn);
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern2($scope, $scope.$saveFn));
function $setup($scope) {
	$saveFn3($scope, $saveFn2);
}
const $save = /*@__PURE__*/ _const("save", ($scope) => $input($scope["#childScope/0"], { save: $scope.save }));
function $saveFn2() {}
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
