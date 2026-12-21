// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope.a, boom("row"));
const $for_content__if = /*@__PURE__*/ _if(2, "<p> </p>", "D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(4, ($scope) => $for_content__if($scope, $scope.e ? 0 : 1)));
const $for_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$for_content__open($scope, !$scope.e);
}));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a1", "<b> </b>", "D ", 0, $catch_content__$params);
