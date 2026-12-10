// template.marko
function len(data) {
	return data.label.length;
}
const $catch_content = _content$1("a2", "caught");
const $if_content__input_data = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, len($scope._._.e)), "a0", ($scope) => $scope._._, "a4", 0);
const $try_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content__input_data);
const $try_content__open = /*@__PURE__*/ _closure_get(7, ($scope) => $try_content__if($scope, $scope._.f ? 0 : 1), "a1");
const $open = /*@__PURE__*/ _fill_let("a5", 5, /* @__PURE__ */ _closure($try_content__open));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));
