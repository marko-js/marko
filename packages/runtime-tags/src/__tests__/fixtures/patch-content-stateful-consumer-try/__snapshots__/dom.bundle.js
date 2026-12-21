// tags/wrap.marko
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $if_content__input_content = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__dynamicTag($scope, $scope._.f)));
const $if = /*@__PURE__*/ _if(2, "<section><!></section>", "D%", $if_content__input_content);
const $open = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));

// template.marko
function check(fail, x) {
	if (fail) throw new Error("boom " + x);
	return x;
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a3", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__input_fail__OR__input_x = /*@__PURE__*/ _or_setup("a7", 1, ($scope) => _text($scope.a, check($scope._._.d, $scope._._.e)));
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("a1", 5, $try_content__input_fail__OR__input_x, ($scope) => $scope._._, "a5", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_x($scope);
};
const $try_content__input_x = /*@__PURE__*/ _closure_get_setup("a2", 6, $try_content__input_fail__OR__input_x, ($scope) => $scope._._, "a6", 0);
const $wrap_content = _content$1("a0", "<!><!><!>", "b%", /* @__PURE__ */ _try_resume("a4", 0, "<p> </p>", "D ", $try_content__setup, 0, $catch_content));
