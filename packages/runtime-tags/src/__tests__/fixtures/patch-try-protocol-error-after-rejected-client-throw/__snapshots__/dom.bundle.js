// template.marko
function boom(message) {
	throw new Error(message);
}
const $catch_content = _content$1("a2", "caught");
const $if_content3__setup = ($scope) => _text($scope.a, boom("outside"));
const $if_content2__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content3__setup);
const $if_content2__open = _fill_let("a0", 1, ($scope) => $if_content2__if($scope, $scope.b ? 0 : 1));
