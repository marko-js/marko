// tags/keep.marko
const $await_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $await_content2__$params = ($scope, body) => $await_content2__dynamicTag($scope, body);
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $await_content__$params = ($scope, next) => $await_content__dynamicTag($scope, next?.value);
const $await_content = /*@__PURE__*/ _await_content(0, "<!><!><!>", "b%");
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__input_items = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__await_promise($scope, $scope._.e.next())));
const $if_content__setup = ($scope) => {
	$if_content__input_items._($scope);
	$if_content__input_later._($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content(1, "<!><!><!>", "b%");
const $if_content__await_promise2 = /*@__PURE__*/ _await_promise(1, $await_content2__$params);
const $if_content__input_later = /*@__PURE__*/ _register("b3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $if_content__await_promise2($scope, $scope._.f)));
const $if = /*@__PURE__*/ _if(1, "<!><!><!><!>", "b%b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));

// template.marko
const $Later_content__input_later = /*@__PURE__*/ _closure_get_setup("a3", 10, ($scope) => _text($scope.a, $scope._.e), 0, "a6", 0);
const $Later_content = /*@__PURE__*/ _content$1("a2", "<b> </b>", "D ", $Later_content__input_later);
_content_closures_resume($Later_content);
const $Yielded_content__input_yielded = /*@__PURE__*/ _closure_get_setup("a1", 9, ($scope) => _text($scope.a, $scope._.d), 0, "a5", 0);
const $Yielded_content = /*@__PURE__*/ _content$1("a0", "<b> </b>", "D ", $Yielded_content__input_yielded);
_content_closures_resume($Yielded_content);
