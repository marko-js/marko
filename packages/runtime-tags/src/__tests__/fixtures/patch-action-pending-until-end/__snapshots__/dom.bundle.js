// template.marko
const $placeholder_content = _content$1("a2", "<i>loading</i>");
const $pattern2 = _action(_let(6, ($scope) => {
	$go($scope, $scope.g[0]);
	$pending($scope, $scope.g[1]);
}), 0, 1, "a0");
const $go__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.h));
const $go = /*@__PURE__*/ _const(7, $go__script);
const $pending = /*@__PURE__*/ _const(8, ($scope) => _text($scope.b, $scope.i ? "going" : "idle"));
