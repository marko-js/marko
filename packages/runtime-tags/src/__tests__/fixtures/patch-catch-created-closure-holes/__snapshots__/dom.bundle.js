// template.marko
const $catch_content__err_message__OR__upper = /*@__PURE__*/ _or_setup("a5", 9, ($scope) => _text($scope.e, $scope.h + $scope.i));
const $catch_content__upper = /*@__PURE__*/ _const(8, ($scope) => {
	_text($scope.d, $scope.i);
	$catch_content__err_message__OR__upper($scope);
});
const $catch_content__input_msg = /*@__PURE__*/ _closure_get_setup("a1", 5, ($scope) => {
	_attr($scope.a, "title", $scope._.d);
	_text($scope.c, $scope._.d);
	$catch_content__upper($scope, $scope._.d.toUpperCase());
}, 0, "a4", 0);
const $catch_content__setup = $catch_content__input_msg;
const $catch_content__err_message = /*@__PURE__*/ _const(7, ($scope) => {
	_text($scope.b, $scope.h);
	$catch_content__err_message__OR__upper($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a0", "<b><!> <!> <!> <!></b>", " D%c%c%c%", $catch_content__setup, $catch_content__$params);
