// tags/show-await.marko
const $if_content__err_message = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.a, $scope._.g)));
const $if_content__setup = $if_content__err_message;
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => _text($scope.b, $scope._._.e), ($scope) => $scope._._, "b4", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content__if = /*@__PURE__*/ _if(2, "<i> </i>", "D ", $if_content__setup);
const $catch_content__err = ($scope, err) => {
	_text($scope.a, err?.name);
	$catch_content__err_message($scope, err?.message);
	$catch_content__if($scope, err ? 0 : 1);
};
const $catch_content__$params = $catch_content__err;
const $catch_content__err_message = /*@__PURE__*/ _const(6, $if_content__err_message);
const $catch_content = _content$1("b0", "<em><!> <!></em><!><!>", "D%c%l%", $catch_content__setup, $catch_content__$params);
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => $input_promise($scope.b, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
