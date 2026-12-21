// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope.a, boom("catch"));
const $catch_content__if = /*@__PURE__*/ _if(1, "<i> </i>", "D ", $if_content__setup);
const $catch_content__open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, ($scope) => $catch_content__if($scope, $scope.c ? 0 : 1)));
const $catch_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$catch_content__open($scope, !$scope.c);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__open($scope, true);
	$catch_content__setup__script($scope);
};
const $catch_content = _content$1("a1", "<button>toggle</button><!><!>", " b%", $catch_content__setup);
