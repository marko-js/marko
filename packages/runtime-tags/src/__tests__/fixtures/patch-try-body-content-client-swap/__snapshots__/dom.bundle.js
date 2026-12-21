// tags/wrapper.marko
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(1);
const $try_content__input_content = /*@__PURE__*/ _closure_get_setup("b2", 5, ($scope) => $try_content__dynamicTag($scope, $scope._.d));
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $catch_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => $catch_content__dynamicTag($scope, $scope._.d), 0, "b4", 0);
const $catch_content = _content$1("b0", "<!><!><!>", "b%", $catch_content__input_content);
const $input_content__closure = /*@__PURE__*/ _closure($catch_content__input_content, $try_content__input_content);
const $input_content = /*@__PURE__*/ _const(3, $input_content__closure);

// template.marko
const $B_content__input_label = /*@__PURE__*/ _closure_get_setup("a4", 10, ($scope) => _text($scope.a, $scope._.f), 0, "a7", 1);
const $B_content = _content$1("a3", "<i>B <!></i>", "Db%", $B_content__input_label);
const $A_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 10, ($scope) => _text($scope.a, $scope._.f), 0, "a7", 0);
const $A_content = _content$1("a1", "<em>A <!></em>", "Db%", $A_content__input_label);
const $alt__OR__A__OR__B = /*@__PURE__*/ _or_setup("a6", 9, ($scope) => $input_content($scope.c, $scope.g ? $scope.h : $scope.i), 2);
const $alt = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g ? "A" : "B");
	$alt__OR__A__OR__B($scope);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$alt($scope, !$scope.g);
}));
