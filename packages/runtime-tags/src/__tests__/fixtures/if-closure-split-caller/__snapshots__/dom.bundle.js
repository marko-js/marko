// tags/panel.marko
const $if_content2__input_label = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "b0");
const $if_content2__setup = ($scope) => {
	$if_content2__input_label($scope);
	$if_content2__input_suffix($scope);
};
const $if_content2__input_suffix = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.b, $scope._._.f), ($scope) => $scope._._, "b1");
const $if_content__if = /*@__PURE__*/ _if(1, "<span><!><!></span>", "D%b%", $if_content2__setup);
const $if_content__open = /*@__PURE__*/ _let(2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1));
const $if_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$if_content__open($scope, !$scope.c);
}));
const $if_content__setup = ($scope) => {
	$if_content__open($scope, true);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(0, "<button>toggle</button><!><!>", " b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);

// template.marko
const $visible = /*@__PURE__*/ _let(3, ($scope) => $input_show($scope.c, $scope.d));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$visible($scope, !$scope.d);
}));
