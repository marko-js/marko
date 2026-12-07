// template.marko
function boom() {
	throw new Error("boom");
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__fail = /*@__PURE__*/ _closure_get(3, ($scope) => _text($scope.a, $scope._.c ? boom() : "ok"), 0, "a0");
const $fail = /*@__PURE__*/ _let(2, /* @__PURE__ */ _closure($try_content__fail));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$fail($scope, true);
}));
