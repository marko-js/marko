// tags/panel.marko
const $catch_content__input_label__OR__err_message = /*@__PURE__*/ _or_setup("b6", 6, ($scope) => _text($scope.b, `${$scope._.d}: ${$scope.f}`));
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b2", 5, $catch_content__input_label__OR__err_message, 0, "b5", 0);
const $catch_content__n = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(7, ($scope) => _text($scope.c, $scope.h)));
const $catch_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$catch_content__n($scope, +$scope.h + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__n($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content__err_message = /*@__PURE__*/ _const(5, $catch_content__input_label__OR__err_message);
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("b0", "<button class=inc><!> <!></button>", " D%c%", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));
