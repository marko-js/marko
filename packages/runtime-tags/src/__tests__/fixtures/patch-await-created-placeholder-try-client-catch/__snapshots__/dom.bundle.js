// tags/show-await.marko
function clientOnly() {
	throw new Error("client only");
}
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b2", "<i>caught <!></i>", "Db%", 0, $catch_content__$params);
const $try_content__n = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, typeof document === "object" && $scope._.g ? clientOnly() : "ok"), "b1");
const $try_content__setup__script = _script("b0", ($scope) => $scope._.c.textContent += "mounted");
const $await_content__n = /*@__PURE__*/ _fill_let("b4", 6, /* @__PURE__ */ _closure($try_content__n));
const $await_content__setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$await_content__n($scope, +$scope.g + 1);
}));

// template.marko
const $placeholder_content = _content$1("a4", "<em>loading</em>");
