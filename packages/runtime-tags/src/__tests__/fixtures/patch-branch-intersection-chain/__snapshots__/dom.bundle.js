// template.marko
const $else_content__count = /*@__PURE__*/ _if_closure(0, 2, ($scope) => _text($scope.a, $scope._.h), "a12");
const $elseif_content__input_title__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.g + " @" + $scope._.h), "a1");
const $elseif_content__count = /*@__PURE__*/ _if_closure(0, 1, $elseif_content__input_title__OR__count, "a11");
const $if_content__input_title__OR__count = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.g + " #" + $scope._.h), "a0");
const $if_content__count = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_title__OR__count, "a10");
const $input_title__OR__count = /*@__PURE__*/ _or(8, ($scope) => _text($scope.b, $scope.g + " root #" + $scope.h), "a8");
const $count = /*@__PURE__*/ _fill_let("a9", 7, ($scope) => {
	$input_title__OR__count($scope);
	$if_content__count($scope);
	$elseif_content__count($scope);
	$else_content__count($scope);
});
const $setup__script = _script("a5", ($scope) => _on($scope.c, "click", function() {
	$count($scope, +$scope.h + 1);
}));
