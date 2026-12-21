// tags/wrap.marko
const $fmts = ($scope) => (value) => $scope.e + ":" + value;
_resumed[_filled_id("b0 e")] = $fmts;

// template.marko
const $for_content__fmt__OR__count = /*@__PURE__*/ _or_setup("a4", 5, ($scope) => _text($scope.b, $scope.d($scope.e)));
const $for_content__count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(4, $for_content__fmt__OR__count));
const $for_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$for_content__count($scope, +$scope.e + 1);
}));
const $for_content__setup = ($scope) => {
	$for_content__count($scope, 0);
	$for_content__setup__script($scope);
};
const $wrap_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<button class=call> </button>", " D ", $for_content__setup, /* @__PURE__ */ _const(3, $for_content__fmt__OR__count));
const $wrap_content__$params = ($scope, $params2) => $wrap_content__for($scope, [$params2[0].fmts]);
const $wrap_content = _content$1("a0", "<!><!><!>", "b%", 0, $wrap_content__$params);
