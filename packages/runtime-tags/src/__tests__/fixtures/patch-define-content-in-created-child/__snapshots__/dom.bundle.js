// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_row__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => $if_content__dynamicTag($scope, $scope._.e, ($_) => ({ label: $scope._.f })), "b0");
const $if_content__input_row = /*@__PURE__*/ _if_closure(1, 0, $if_content__input_row__OR__input_label, "b2");
const $if_content__setup = ($scope) => {
	$if_content__input_row._($scope);
	$if_content__input_label._($scope);
};
const $if_content__input_label = /*@__PURE__*/ _if_closure(1, 0, $if_content__input_row__OR__input_label, "b3");
const $if = /*@__PURE__*/ _if(1, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("b4", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));

// template.marko
const $Row_content__$params = ($scope, $params2) => _text($scope.a, $params2[0].label);
const $Row_content = _content$1("a0", "<em> </em>", "D ", 0, $Row_content__$params);
