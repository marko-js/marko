// tags/pick-panel.marko
const $if_content__out = /*@__PURE__*/ _register("b10", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.i)));
const $if_content__setup = $if_content__out;
const $catch_content__out = /*@__PURE__*/ _const(8, $if_content__out);
const $catch_content__m__OR__a = /*@__PURE__*/ _or_setup("b7", 7, ($scope) => $catch_content__out($scope, $scope.f + $scope.g));
const $catch_content__m = /*@__PURE__*/ _const(5, $catch_content__m__OR__a);
const $catch_content__k__OR__v = ($scope) => $catch_content__m($scope, $scope.e ? $scope.d : "x");
const $catch_content__obj = _let(2, ($scope) => {
	$catch_content__k($scope, $scope.c.k);
	$catch_content__v($scope, $scope.c.v);
	$catch_content__k__OR__v($scope);
});
const $catch_content__input_o = /*@__PURE__*/ _closure_get_setup("b2", 7, ($scope) => $catch_content__obj($scope, $scope._.d), 0, "b5", 0);
const $catch_content__setup__script = _script("b1", ($scope) => _on($scope.b, "click", function() {
	$catch_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_o($scope);
	$catch_content__input_a($scope);
	$catch_content__on($scope);
	$catch_content__setup__script($scope);
};
const $catch_content__a = /*@__PURE__*/ _const(6, $catch_content__m__OR__a);
const $catch_content__input_a = /*@__PURE__*/ _closure_get_setup("b3", 8, ($scope) => $catch_content__a($scope, $scope._.e + ""), 0, "b6", 0);
const $catch_content__if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__setup);
const $catch_content__on = /*@__PURE__*/ _closure_get(10, ($scope) => $catch_content__if($scope, $scope._.g ? 0 : 1));
const $catch_content__k = /*@__PURE__*/ _const(3);
const $catch_content__v = /*@__PURE__*/ _const(4);
const $catch_content = _content$1("b0", "<!><!><button>flip</button>", "b%b ", $catch_content__setup);
