// template.marko
const $boxp_content__l = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => _text($scope.b, $scope.f)));
const $boxp_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$boxp_content__l($scope, $scope.f + "+");
}));
const $boxp_content__$params = ($scope, $params2) => $boxp_content__l($scope, String($params2[0].x));
const $boxp_content = _content$1("a0", "<button> </button>", " D ", $boxp_content__setup, $boxp_content__$params);
