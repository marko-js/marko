// template.marko
const $catch_content__shown = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, ($scope) => _text($scope.b, $scope.f)));
const $catch_content__setup = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$catch_content__shown($scope, $scope.f + "!");
}));
const $catch_content__$params = ($scope, err) => $catch_content__shown($scope, err?.message);
const $catch_content = _content$1("a1", "<button> </button>", " D ", $catch_content__setup, $catch_content__$params);
