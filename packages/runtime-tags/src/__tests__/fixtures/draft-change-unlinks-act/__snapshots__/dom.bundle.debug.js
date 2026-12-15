// template.marko
const $template = "<p> </p><button>go</button><button>type</button><button>source</button>";
const $walks = "D l b b b";
const $d = /*@__PURE__*/ _draft("d/5", ($scope) => _text($scope["#text/0"], $scope.d));
const $n = /*@__PURE__*/ _let("n/4", ($scope) => $d($scope, `source ${$scope.n}`));
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/8", ($scope) => $go($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#8/action", ($scope) => $scope.$goFn);
const $goFn3 = /*@__PURE__*/ _const("$goFn", ($scope) => $pattern2($scope, $scope.$goFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$d($scope, "typed");
	});
	_on($scope["#button/3"], "click", function() {
		$n($scope, +$scope.n + 1);
	});
});
function $setup($scope) {
	$n($scope, 1);
	$goFn3($scope, $goFn2($scope));
	$setup__script($scope);
}
const $go__script = _script("__tests__/template.marko_0_go#9", ($scope) => _on($scope["#button/1"], "click", $scope.go));
const $go = /*@__PURE__*/ _const("go", $go__script);
const $goFn2 = ($scope) => function() {
	$d($scope, "guess");
	return new Promise((resolve) => globalThis.settle = resolve);
};
_resumed["__tests__/template.marko_0/goFn2"] = $goFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
