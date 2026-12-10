// tags/outer.marko
const $input_label__OR__f = /*@__PURE__*/ _or(6, ($scope) => _text($scope.a, $scope.f($scope.e)), "b0");
const $f = _fill_let("b1", 5, $input_label__OR__f);

// template.marko
const $fn = ($scope) => (v) => $scope.d + v;
_bind_resume("a0 d", $fn);
