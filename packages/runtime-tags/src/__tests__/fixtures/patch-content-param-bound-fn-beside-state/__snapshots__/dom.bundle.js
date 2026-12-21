// tags/wrap.marko
const $fmt = ($scope) => (value) => $scope.e + ":" + value;
_resumed[_filled_id("b0 e")] = $fmt;

// template.marko
const $wrap_content__fmt__OR__count = /*@__PURE__*/ _or_setup("a3", 6, ($scope) => _text($scope.b, $scope.e($scope.f)));
const $wrap_content__count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, $wrap_content__fmt__OR__count));
const $wrap_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$wrap_content__count($scope, +$scope.f + 1);
}));
const $wrap_content__setup = ($scope) => {
	$wrap_content__count($scope, 0);
	$wrap_content__setup__script($scope);
};
const $wrap_content__fmt = /*@__PURE__*/ _const(4, $wrap_content__fmt__OR__count);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__fmt($scope, $params2[0].fmt);
const $wrap_content = _content$1("a0", "<button class=call> </button>", " D ", $wrap_content__setup, $wrap_content__$params);
