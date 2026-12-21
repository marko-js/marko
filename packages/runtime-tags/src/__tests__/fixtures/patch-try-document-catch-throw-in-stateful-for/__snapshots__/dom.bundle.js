// template.marko
function len(data) {
	return data.label.length;
}
const $catch_content = _content$1("a3", "caught");
const $for_content__input_data = /*@__PURE__*/ _closure_get_setup("a2", 6, ($scope) => _text($scope.b, len($scope._._.e)), ($scope) => $scope._._, "a6", 0);
const $for_content__setup = $for_content__input_data;
const $for_content__$params = ($scope, row) => _text($scope.a, row);
const $try_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<p><!>: <!></p>", "D%c%", $for_content__setup, $for_content__$params);
const $try_content__rows = /*@__PURE__*/ _closure_get_setup("a1", 7, ($scope) => $try_content__for($scope, [$scope._.f]));
const $rows = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($try_content__rows)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$rows($scope, [...$scope.f, $scope.f.length + 1]);
}));
