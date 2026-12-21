// template.marko
const $if_content__input_w__OR__y = /*@__PURE__*/ _or_setup("a6", 6, ($scope) => _text($scope.a, $scope.f + $scope._.f));
const $if_content__y = _fill("a2", /*@__PURE__*/ _let(5, $if_content__input_w__OR__y));
const $if_content__x__OR__f = /*@__PURE__*/ _or_setup("a5", 4, ($scope) => {
	_text($scope.b, $scope.d($scope.c));
	$if_content__y($scope, $scope.d($scope.c));
});
const $if_content__x = _let(2, $if_content__x__OR__f);
function $f(v) {
	return v;
}
_resumed.a0 = $f;
