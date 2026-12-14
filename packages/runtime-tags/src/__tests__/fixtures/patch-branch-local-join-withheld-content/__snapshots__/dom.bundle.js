// tags/child.marko
const $frag_content__c = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.a, $scope._.c), "b2", 0, "b0", 0);
const $frag_content = _content$1("b1", "<em> </em>", "D ", $frag_content__c);
const $if_content__input_a__OR__c = /*@__PURE__*/ _or(3, ($scope) => _text($scope.a, $scope._.f + $scope.c), "b4");
const $if_content__input_a = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_a__OR__c, "b7");
const $if_content__input_mode__OR__frag_content = /*@__PURE__*/ _or(6, ($scope) => _attr_content($scope, "b", $scope._.g ? $scope.f : null), "b5");
const $if_content__input_mode = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_mode__OR__frag_content, "b8");
const $input_a = /*@__PURE__*/ _const(5, $if_content__input_a);
const $input_mode = /*@__PURE__*/ _const(6, $if_content__input_mode);

// template.marko
const $n = /*@__PURE__*/ _fill_let("a1", 9, ($scope) => $input_a($scope.a, $scope.j));
const $m = /*@__PURE__*/ _fill_let("a2", 10, ($scope) => {
	$input_mode($scope.a, $scope.k);
	$input_mode($scope.b, $scope.k);
});
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$n($scope, +$scope.j + 1);
	});
	_on($scope.d, "click", function() {
		$m($scope, !$scope.k);
	});
});
