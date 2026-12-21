// tags/show-await.marko
function count(el) {
	return (parseInt(el.textContent) || 0) + 1;
}
const $await_content__input_label__script = _script_patch(_filled_id("b1 ^e"), ($scope) => $scope.e.textContent = count($scope.e) + " " + $scope._.e);
const $await_content__setup__script = _script("b2", ($scope) => $scope.d.textContent = count($scope.d) + " " + $scope.a.textContent);
const $await_content__x__script = _script_patch(_filled_id("b0 h"), ($scope) => $scope.f.textContent = count($scope.f) + " " + $scope.h);
const $await_content__$params = /* @__PURE__ */ _const(7, ($scope) => {
	_text($scope.c, $scope.h);
	$await_content__x__script($scope);
});
const $await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $input_promise = $await_promise;

// template.marko
const $if_content__p = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_promise($scope.a, $scope._.g)));
const $p = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, $if_content__p));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
