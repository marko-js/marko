// template.marko
function check(title, fail) {
	if (fail) {
		const err = new Error("boom " + title, { cause: /* @__PURE__ */ new Error("cause") });
		err.extra = "extra";
		throw err;
	}
	return title;
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a3", "<p> </p>", "D ", 0, $catch_content__$params);
const $try_content__input_title__OR__input_fail = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, check($scope._._.d, $scope._._.e)), "a0");
const $try_content__input_title = /*@__PURE__*/ _closure_get(6, $try_content__input_title__OR__input_fail, "a1", ($scope) => $scope._._, "a7", 0);
const $try_content__setup = ($scope) => {
	$try_content__input_title($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get(7, $try_content__input_title__OR__input_fail, "a2", ($scope) => $scope._._, "a8", 0);
const $placeholder_content = _content$1("a6", "<!><!><!>", "b%", /* @__PURE__ */ _try_resume("a4", 0, "<p> </p>", "D ", $try_content__setup, 0, $catch_content));
