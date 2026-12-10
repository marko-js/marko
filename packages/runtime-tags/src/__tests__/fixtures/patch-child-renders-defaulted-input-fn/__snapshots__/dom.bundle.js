// tags/label-view.marko
const $input_fmt = ($scope, input_fmt) => _text($scope.a, (input_fmt ?? (() => "none"))());

// template.marko
const $upper__OR__up__OR__low = /*@__PURE__*/ _or(8, ($scope) => $input_fmt($scope.a, $scope.f ? $scope.g : $scope.h), "a3", 2);
const $upper = /*@__PURE__*/ _fill_let("a4", 5, $upper__OR__up__OR__low);
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$upper($scope, !$scope.f);
}));
const $up = ($scope) => () => "U" + $scope.e;
const $low = ($scope) => () => "l" + $scope.e;
_bind_resume("a0 e", $up);
_bind_resume("a1 e", $low);
