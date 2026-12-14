// tags/counter.marko
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $input_content__OR__count = /*@__PURE__*/ _or(6, ($scope) => $dynamicTag($scope, $scope.e, ($_) => ({ value: $scope.f })), "b1");
const $count$1 = /*@__PURE__*/ _fill_let("b2", 5, $input_content__OR__count);
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count$1($scope, +$scope.f + 1);
}));

// template.marko
const $counter_content__input_show__OR__value = /*@__PURE__*/ _or(4, ($scope) => _text($scope.a, $scope._.f ? $scope.d : "-"), "a3");
const $counter_content__input_show = /*@__PURE__*/ _closure_get(7, $counter_content__input_show__OR__value, "a4", 0, "a7", 1);
const $counter_content__setup = $counter_content__input_show;
const $counter_content__value = /*@__PURE__*/ _const(3, $counter_content__input_show__OR__value);
const $counter_content__$params = ($scope, $params3) => $counter_content__value($scope, $params3[0].value);
const $counter_content = _content("a5", "<i> </i>", "D ", $counter_content__setup, $counter_content__$params);
const $Label_content__input_show__OR__value = /*@__PURE__*/ _or(4, ($scope) => _text($scope.a, $scope._.f ? $scope.d : "-"), "a2");
const $Label_content__value = /*@__PURE__*/ _const(3, $Label_content__input_show__OR__value);
const $count = /*@__PURE__*/ _fill_let("a8", 6, ($scope) => $Label_content__value($scope.b, $scope.g));
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
