// template.marko
const $placeholder_content = _content$1("a2", "<i>loading</i>");
const $go__script = _script("a3", ($scope) => _on($scope.a, "click", $scope.g));
const $go = _action(_let(6, ($scope) => {
	$go_pending($scope, $scope.g?.pending);
	$go__script($scope);
}), 6, 0, ($_) => $go_pending, "a0");
const $go_pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.b, $scope.h ? "going" : "idle"));
