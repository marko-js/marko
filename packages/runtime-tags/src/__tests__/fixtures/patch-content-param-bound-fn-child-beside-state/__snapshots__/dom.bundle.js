// tags/counter.marko
const $template = "<button class=call> </button>";
const $walks = " D l";
const $input_fmt__OR__indexOf = /*@__PURE__*/ _or_setup("b2", 6, ($scope) => _text($scope.b, $scope.e($scope.f)));
const $indexOf = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(5, $input_fmt__OR__indexOf));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$indexOf($scope, +$scope.f + 1);
}));
function $setup($scope) {
	$indexOf($scope, 0);
	$setup__script($scope);
}
const $fmt$1 = /*@__PURE__*/ _const(4, $input_fmt__OR__indexOf);

// tags/wrap.marko
const $fmt = ($scope) => (value) => $scope.e + ":" + value;
_resumed[_filled_id("c0 e")] = $fmt;

// template.marko
const $wrap_content__setup = ($scope) => $setup($scope.a);
const $wrap_content__$params = ($scope, $params2) => $fmt$1($scope.a, $params2[0].fmt);
const $wrap_content = _content$1("a0", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $wrap_content__setup, $wrap_content__$params);
