// template.marko
function boom(message) {
	throw new Error(message);
}
const $await_content__$params = ($scope, value) => _text($scope.a, boom("body " + value));
const $catch_content__setup = ($scope) => _text($scope.a, boom("catch"));
const $catch_content = _content("a3", "<i>caught <!></i>", "Db%", $catch_content__setup);
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("late", 1));
};
const $placeholder_content__n__script = _script("a0", ($scope) => document.body.dataset.placeholderEffect = String($scope._._.e));
const $placeholder_content__n = /*@__PURE__*/ _closure_get(5, ($scope) => {
	_text($scope.a, $scope._._.e);
	$placeholder_content__n__script($scope);
}, ($scope) => $scope._._, "a1");
const $placeholder_content = _content("a2", "<b>loading <!></b>", "Db%", $placeholder_content__n);
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content));
const $show = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $n = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($placeholder_content__n));
const $setup__script = _script("a4", ($scope) => {
	_on($scope.a, "click", function() {
		$show($scope, true);
	});
	_on($scope.b, "click", function() {
		$n($scope, +$scope.e + 1);
	});
});
