// tags/price-card.marko
const $input_label__OR__qty = /*@__PURE__*/ _or_setup("b2", 6, ($scope) => _text($scope.a, $scope.e + " x" + $scope.f));
const $qty = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, $input_label__OR__qty));
const $setup__script$1 = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$qty($scope, +$scope.f + 1);
}));

// tags/promo-tag.marko
const $input_text__OR__seen = /*@__PURE__*/ _or_setup("c2", 6, ($scope) => _text($scope.a, $scope.e + " (" + $scope.f + ")"));
const $seen = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(5, $input_text__OR__seen));
const $setup__script = _script("c0", ($scope) => _on($scope.b, "click", function() {
	$seen($scope, +$scope.f + 1);
}));

// tags/site-footer.marko
const $input_year__OR__frozen = /*@__PURE__*/ _or_setup("d1", 5, ($scope) => _text($scope.a, $scope.d + $scope.e));
const $frozen = _fill("d0", /*@__PURE__*/ _let(4, $input_year__OR__frozen));
