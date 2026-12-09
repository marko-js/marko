// template.marko
const $frame_content2__input_label__OR__b = /*@__PURE__*/ _or(2, ($scope) => _text($scope.b, $scope._._.g + ":" + $scope._._.i), "a5");
const $frame_content2__b = /*@__PURE__*/ _closure_get(11, ($scope) => {
	_text($scope.a, $scope._._.i);
	$frame_content2__input_label__OR__b($scope);
}, "a6", ($scope) => $scope._._);
const $frame_content__input_label__OR__a = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._._.g + ":" + $scope._._.h), "a1");
const $frame_content__a = /*@__PURE__*/ _closure_get(10, $frame_content__input_label__OR__a, "a2", ($scope) => $scope._._);
const $a = /*@__PURE__*/ _fill_let("a11", 7, /* @__PURE__ */ _closure($frame_content__a));
const $b = /*@__PURE__*/ _fill_let("a12", 8, /* @__PURE__ */ _closure($frame_content2__b));
const $setup__script = _script("a9", ($scope) => {
	_on($scope.b, "click", function() {
		$a($scope, +$scope.h + 1);
	});
	_on($scope.c, "click", function() {
		$b($scope, $scope.i + 10);
	});
});
