// template.marko
function boom(message) {
	throw new Error(message);
}
const $catch_content2 = _content$1("a3", "caught");
const $if_content3__setup = ($scope) => _text($scope.a, boom("branch"));
const $if_content2__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = _fill("a8", /*@__PURE__*/ _let(1, ($scope) => $if_content2__if($scope, $scope.b ? 0 : 1)));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a2", "<i> </i>", "D ", 0, $catch_content__$params);
