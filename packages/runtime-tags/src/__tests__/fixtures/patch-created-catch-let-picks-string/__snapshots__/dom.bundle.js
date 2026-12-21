// tags/pick-panel.marko
const $if_content__pick = /*@__PURE__*/ _register("b9", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g)));
const $if_content__setup = $if_content__pick;
const $catch_content__pick = /*@__PURE__*/ _const(6, $if_content__pick);
const $catch_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("b6", 5, ($scope) => $catch_content__pick($scope, $scope.c ? $scope.e : $scope.d), 2);
const $catch_content__flip = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(2, $catch_content__flip__OR__one__OR__two));
const $catch_content__input_start = /*@__PURE__*/ _closure_get_setup("b2", 6, ($scope) => $catch_content__flip($scope, $scope._.d), 0, "b5", 0);
const $catch_content__one = /*@__PURE__*/ _const(3, $catch_content__flip__OR__one__OR__two);
const $catch_content__two = /*@__PURE__*/ _const(4, $catch_content__flip__OR__one__OR__two);
const $catch_content__setup__script = _script("b1", ($scope) => _on($scope.b, "click", function() {
	$catch_content__flip($scope, false);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_start($scope);
	$catch_content__on($scope);
	$catch_content__one($scope, "one");
	$catch_content__two($scope, "two");
	$catch_content__setup__script($scope);
};
const $catch_content__if = /*@__PURE__*/ _if(0, "<b> </b>", "D ", $if_content__setup);
const $catch_content__on = /*@__PURE__*/ _closure_get(8, ($scope) => $catch_content__if($scope, $scope._.f ? 0 : 1));
const $catch_content = _content$1("b0", "<!><!><button>flip</button>", "b%b ", $catch_content__setup);
