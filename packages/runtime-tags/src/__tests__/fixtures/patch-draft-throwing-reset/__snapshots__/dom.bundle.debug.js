// template.marko
const $template = "<form><input></form><p> </p><button>change</button>";
const $walks = "D lD l b";
const $title = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_title#6/fill", "title/6", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.title, $valueChange($scope));
	_text($scope["#text/1"], $scope.title);
});
const $input_title = $title;
const $pattern2 = _action_resume(_let("$pattern/9", ($scope) => $change($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#9/action", ($scope) => $scope.$changeFn);
const $changeFn3 = /*@__PURE__*/ _const("$changeFn", ($scope) => $pattern2($scope, $scope.$changeFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_attr_input_value_script($scope, "#input/0");
	_on($scope["#button/2"], "click", function() {
		$scope.change();
	});
});
function $setup($scope) {
	$changeFn3($scope, $changeFn2($scope));
	$setup__script($scope);
}
const $change = /*@__PURE__*/ _const("change");
const $input = ($scope, input) => $input_title($scope, input.title);
const $valueChange = ($scope) => function(next) {
	$title($scope, next);
	if (next === "start") throw new Error("reset");
};
const $changeFn2 = ($scope) => () => {
	$title($scope, "temporary");
};
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
_resumed["__tests__/template.marko_0/changeFn2"] = $changeFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
