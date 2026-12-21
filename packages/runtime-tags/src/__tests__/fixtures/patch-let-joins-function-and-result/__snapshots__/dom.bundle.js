// template.marko
const $input_label__OR__first = /*@__PURE__*/ _or_setup("a3", 9, ($scope) => _text($scope.a, $scope.i + $scope.g));
const $first = _fill("a1", /*@__PURE__*/ _let(8, $input_label__OR__first));
const $input_label__OR__format = /*@__PURE__*/ _or_setup("a4", 11, ($scope) => _text($scope.b, $scope.k($scope.g)));
const $format2 = _fill("a2", /*@__PURE__*/ _let(10, $input_label__OR__format));
const $format = ($scope) => (value) => $scope.f + value;
_resumed.a0 = $format;
