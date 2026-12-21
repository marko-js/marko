// tags/wrapper.marko
function boom() {
	throw new Error("SHOWN_message");
}
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("b3", 6, ($scope) => _text($scope.a, $scope._.e ? boom() : "ok"));
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $catch_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 5, ($scope) => $catch_content__dynamicTag($scope, $scope._.d), 0, "b4", 0);
const $catch_content = _content$1("b0", "<!><!><!>", "b%", $catch_content__input_content);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const(4, $input_fail__closure);

// template.marko
const $B_content__input_label = /*@__PURE__*/ _closure_get_setup("a4", 11, ($scope) => _text($scope.a, $scope._.f), 0, "a7", 1);
const $B_content = _content$1("a3", "<i>B <!></i>", "Db%", $B_content__input_label);
const $A_content__input_label = /*@__PURE__*/ _closure_get_setup("a2", 11, ($scope) => _text($scope.a, $scope._.f), 0, "a7", 0);
const $A_content = _content$1("a1", "<em>A <!></em>", "Db%", $A_content__input_label);
const $count = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.b, $scope.h);
	$input_fail($scope.c, $scope.h > 1);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.h + 1);
}));
