// tags/child.marko
function check(title, fail) {
	if (fail) {
		const err = new Error("boom " + title, { cause: /* @__PURE__ */ new Error("cause") });
		err.extra = "extra";
		throw err;
	}
	return title;
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("b2", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_title__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, check($scope._._.d, $scope._._.e)));
const $try_content__input_title = /*@__PURE__*/ _closure_get(6, $try_content__input_title__OR__input_fail, ($scope) => $scope._._, "b0");
const $try_content__setup = ($scope) => {
	$try_content__input_title($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get(7, $try_content__input_title__OR__input_fail, ($scope) => $scope._._, "b1");
const $placeholder_content = _content("b4", "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<p> </p>", "D ", $try_content__setup, 0, $catch_content));
const $input_title__closure = /*@__PURE__*/ _closure($try_content__input_title);
const $input_title$1 = /*@__PURE__*/ _const(3, $input_title__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail$1 = /*@__PURE__*/ _const(4, $input_fail__closure);

// tags/mid.marko
const $input_title = ($scope, input_title) => {
	$input_title$1($scope.a, input_title);
	$input_fail$1($scope.b, input_title === "zz");
};
const $input_fail = ($scope, input_fail) => {
	$input_fail$1($scope.a, input_fail);
	$input_title$1($scope.b, String(input_fail));
};

// template.marko
const $n = /*@__PURE__*/ _let(7, ($scope) => {
	$input_title$1($scope.b, "t" + $scope.h);
	$input_fail$1($scope.c, $scope.h > 5);
	$input_title$1($scope.e, "t" + $scope.h);
	$input_fail$1($scope.e, $scope.h > 5);
	$input_title($scope.f, "t" + $scope.h);
	$input_fail($scope.g, $scope.h > 5);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.h + 1);
}));
