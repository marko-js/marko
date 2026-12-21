// template.marko
function boom() {
	throw new Error("boom");
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content("a3", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content2__failed = /*@__PURE__*/ _closure_get(4, ($scope) => _text($scope.a, $scope._.d >= 2 ? boom() : "second"), 0, "a2");
const $try_content__failed = /*@__PURE__*/ _closure_get(4, ($scope) => _text($scope.a, $scope._.d >= 1 ? boom() : "first"), 0, "a1");
const $failed = /*@__PURE__*/ _let(3, /* @__PURE__ */ _closure($try_content__failed, $try_content2__failed));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$failed($scope, +$scope.d + 1);
}));
