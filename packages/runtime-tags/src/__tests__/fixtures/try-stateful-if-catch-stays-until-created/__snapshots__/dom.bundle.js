// template.marko
function len(data) {
	return data.label.length;
}
const $catch_content = _content("a4", "caught");
const $if_content2__input_data = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.a, len($scope._._._.g)), ($scope) => $scope._._._, "a0");
const $if_content2__setup = $if_content2__input_data;
const $try_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	console.log($scope._._.f);
}));
const $try_content__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content2__setup);
const $try_content__open = /*@__PURE__*/ _closure_get(10, ($scope) => $try_content__if($scope, $scope._._.h ? 0 : 1), ($scope) => $scope._._, "a3");
const $open = /*@__PURE__*/ _let(7, /* @__PURE__ */ _closure($try_content__open));
const $setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.h);
}));
