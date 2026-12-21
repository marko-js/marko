// tags/child.marko
const $frag_content__input_a__OR__c = /*@__PURE__*/ _or_setup("b9", 2, ($scope) => _text($scope.a, $scope._._.f + $scope._.b));
const $frag_content__input_a = /*@__PURE__*/ _closure_get_setup("b1", 8, $frag_content__input_a__OR__c, ($scope) => $scope._._, "b7", 0);
const $frag_content__setup = ($scope) => {
	$frag_content__input_a($scope);
	$frag_content__c($scope);
};
const $frag_content__c = /*@__PURE__*/ _closure_get_setup("b2", 10, ($scope) => {
	_text($scope.b, $scope._.b);
	$frag_content__input_a__OR__c($scope);
}, 0, "b8", 0);
const $frag_content = _content$1("b0", "<em> </em><i> </i>", "D lD ", $frag_content__setup);
const $if_content__input_mode__OR__frag_content = /*@__PURE__*/ _or_setup("b6", 4, ($scope) => _attr_content($scope, "a", $scope._.g ? $scope.d : null));
const $if_content__input_mode = /*@__PURE__*/ _register("b5", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_mode__OR__frag_content));
const $input_a__closure = /*@__PURE__*/ _closure($frag_content__input_a);
const $input_a = /*@__PURE__*/ _const(5, $input_a__closure);
const $input_mode = /*@__PURE__*/ _const(6, $if_content__input_mode);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(9, ($scope) => $input_a($scope.a, $scope.j)));
const $m = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(10, ($scope) => {
	$input_mode($scope.a, $scope.k);
	$input_mode($scope.b, $scope.k);
}));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$n($scope, +$scope.j + 1);
	});
	_on($scope.d, "click", function() {
		$m($scope, !$scope.k);
	});
});
