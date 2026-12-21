// template.marko
const $await_content3__$params = ($scope, user) => _text($scope.a, user?.name);
const $catch_content = _content$1("a4", "<b>failed</b>");
const $await_content3 = /*@__PURE__*/ _await_content(0, "<p> </p>", "D ");
const $inputtag_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content3__$params);
const $inputtag_content__input_boxed = /*@__PURE__*/ _closure_get_setup("a3", 15, ($scope) => $inputtag_content__await_promise($scope, $scope._.l), 0, "a11", 0);
const $inputtag_content__setup = ($scope) => {
	$inputtag_content__input_boxed($scope);
	$await_content3($scope);
};
const $inputtag_content = /*@__PURE__*/ _content$1("a2", "<!><!><!>", "b%", $inputtag_content__setup);
_content_closures_resume($inputtag_content);
const $n = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(12, ($scope) => _text($scope.b, $scope.m)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.m + 1);
}));
