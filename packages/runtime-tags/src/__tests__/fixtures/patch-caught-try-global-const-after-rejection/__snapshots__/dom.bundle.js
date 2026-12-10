// template.marko
function boom() {
	throw new Error("boom");
}
const $if_content2__setup = ($scope) => _text($scope.a, boom());
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_let("a3", 1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1));
const $catch_content__filters_label = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._.d), "a0", 0, "a7", 0);
const $catch_content = _content$1("a2", "<div><button> </button></div>", "E ", $catch_content__filters_label);
