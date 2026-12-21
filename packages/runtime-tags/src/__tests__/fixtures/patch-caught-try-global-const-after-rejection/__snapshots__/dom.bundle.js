// template.marko
function boom() {
	throw new Error("boom");
}
const $if_content2__setup = ($scope) => _text($scope.a, boom());
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill("a7", /*@__PURE__*/ _let(1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1)));
const $catch_content__filters_label = /*@__PURE__*/ _closure_get_setup("a3", 6, ($scope) => _text($scope.a, $scope._.d), 0, "a2", 0);
const $catch_content = _content$1("a0", "<div><button> </button></div>", "E ", $catch_content__filters_label);
