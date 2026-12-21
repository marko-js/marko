// tags/outer.marko
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("bound fill"));
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b2", "<b> </b>", "D ", 0, $catch_content__$params);
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__content = _fill("b5", /*@__PURE__*/ _let(1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1)));

// template.marko
const $outer_content = _content$1("a0", "<em>content</em>");
