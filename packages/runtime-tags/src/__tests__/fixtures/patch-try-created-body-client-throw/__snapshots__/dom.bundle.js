// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("body"));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content2__setup);
const $try_content__open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, ($scope) => $try_content__if($scope, $scope.c ? 0 : 1)));
const $try_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$try_content__open($scope, !$scope.c);
}));
