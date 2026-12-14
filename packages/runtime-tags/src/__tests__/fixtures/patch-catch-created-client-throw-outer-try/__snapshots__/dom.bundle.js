// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content__setup = ($scope) => _text($scope.a, boom("catch"));
const $catch_content2__if = /*@__PURE__*/ _if(1, "<i> </i>", "D ", $if_content__setup);
const $catch_content2__open = /*@__PURE__*/ _fill_let("a1", 2, ($scope) => $catch_content2__if($scope, $scope.c ? 0 : 1));
const $catch_content2__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$catch_content2__open($scope, !$scope.c);
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__open($scope, true);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content$1("a3", "<button>toggle</button><!><!>", " b%", $catch_content2__setup);
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a4", "<b> </b>", "D ", 0, $catch_content__$params);
