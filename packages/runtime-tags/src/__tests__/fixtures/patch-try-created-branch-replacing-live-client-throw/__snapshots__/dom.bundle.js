// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content3__setup = ($scope) => _text($scope.a, boom("branch"));
const $if_content2__if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = /*@__PURE__*/ _fill("a8", /*@__PURE__*/ _let(2, ($scope) => $if_content2__if($scope, $scope.c ? 0 : 1)));
const $if_content2__setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$if_content2__open($scope, !$scope.c);
}));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a2", "<b> </b>", "D ", 0, $catch_content__$params);
