// template.marko
const $template = "<a href=/x class=bad>bad</a><button>save</button><a href=/next class=stay>stay</a><p> </p>";
const $walks = " b b bD l";
const $page = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_page#7/fill", "page/7", ($scope) => _text($scope["#text/3"], $scope.page));
const $input_page = $page;
const $pattern2 = _action_resume(_let("$pattern/10", ($scope) => $save($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#10/action", ($scope) => $scope.$saveFn);
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern2($scope, $scope.$saveFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#a/0"], "click", function(ev) {
		ev.preventDefault();
		throw new Error("handler");
	});
	_on($scope["#button/1"], "click", function() {
		$scope.save();
	});
	_on($scope["#a/2"], "click", function(ev) {
		ev.preventDefault();
		$page($scope, $scope.page + 1);
	});
});
function $setup($scope) {
	$saveFn3($scope, $saveFn2);
	$setup__script($scope);
}
const $save = /*@__PURE__*/ _const("save");
const $input = ($scope, input) => $input_page($scope, input.page);
function $saveFn2() {}
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
