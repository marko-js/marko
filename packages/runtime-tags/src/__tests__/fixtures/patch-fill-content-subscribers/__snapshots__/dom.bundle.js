// template.marko
const $frame_content2__input_label__OR__b = /*@__PURE__*/ _or_setup("a10", 1, ($scope) => _text($scope.a, $scope._.g + ":" + $scope._.i));
const $frame_content2__b = /*@__PURE__*/ _closure_get_setup("a6", 11, $frame_content2__input_label__OR__b);
const $frame_content__input_label__OR__a = /*@__PURE__*/ _or_setup("a9", 1, ($scope) => _text($scope.a, $scope._.g + ":" + $scope._.h));
const $frame_content__a = /*@__PURE__*/ _closure_get_setup("a3", 10, $frame_content__input_label__OR__a);
const $a = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(7, /* @__PURE__ */ _closure($frame_content__a)));
const $b = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(8, /* @__PURE__ */ _closure($frame_content2__b)));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$a($scope, +$scope.h + 1);
	});
	_on($scope.d, "click", function() {
		$b($scope, +$scope.i + 1);
	});
});
