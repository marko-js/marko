// tags/counter.marko
const $template = "<button class=call> </button>";
const $walks = " D l";
const $input_fmt__OR__count = /*@__PURE__*/ _or(6, ($scope) => _text($scope.b, $scope.e($scope.f)), "b1");
const $count = /*@__PURE__*/ _fill_let("b2", 5, $input_fmt__OR__count);
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.f + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $fmt$1 = /*@__PURE__*/ _const(4, $input_fmt__OR__count);

// tags/wrap.marko
const $fmt = ($scope) => (value) => $scope.e + ":" + value;
_bind_resume("c0 e", $fmt);

// template.marko
const $wrap_content__setup = ($scope) => $setup($scope.a);
const $wrap_content__$params = ($scope, $params2) => $fmt$1($scope.a, $params2[0].fmt);
const $wrap_content = _content$1("a0", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $wrap_content__setup, $wrap_content__$params);
