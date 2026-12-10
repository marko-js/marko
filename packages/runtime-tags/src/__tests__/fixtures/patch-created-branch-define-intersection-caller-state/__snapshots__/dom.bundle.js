// tags/panel.marko
const $Inner_content__c__OR__k = /*@__PURE__*/ _or(4, ($scope) => _text($scope.a, $scope._.b + $scope.d), "b2");
const $Inner_content__c = /*@__PURE__*/ _closure_get(9, $Inner_content__c__OR__k, "b1");
const $Inner_content__k = /*@__PURE__*/ _const(3, $Inner_content__c__OR__k);
const $if_content__c = /*@__PURE__*/ _const(1, /* @__PURE__ */ _closure($Inner_content__c));
const $if_content__input_x = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__c($scope, `${$scope._.f}:`), "b3");
const $if_content__n = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $Inner_content__k($scope.a, $scope._.g), "b7");
const $n = /*@__PURE__*/ _fill_let("b6", 6, $if_content__n);
const $setup__script$1 = _script("b5", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
const $input_x = /*@__PURE__*/ _const(5, $if_content__input_x);

// template.marko
const $x = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_x($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$x($scope, $scope.f + "!");
}));
