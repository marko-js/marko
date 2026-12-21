// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $catch_content__unit = /*@__PURE__*/ _const(1, /* @__PURE__ */ _fill_global("a4", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope.a, $scope.$.brand + $scope.b)), "brand"));
const $catch_content__setup = ($scope) => $catch_content__unit($scope, "km");
const $catch_content = _content("a1", "<em> </em>", "D ", $catch_content__setup);
const $try_content__setup = ($scope) => _text($scope.a, boom("x"));
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", /* @__PURE__ */ _try(0, "<p> </p>", "D ", $try_content__setup, 0, $catch_content));
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
