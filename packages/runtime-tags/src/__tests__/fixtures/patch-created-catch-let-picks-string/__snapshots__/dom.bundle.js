// tags/pick-panel.marko
const $if_content__pick = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g), "b9");
const $if_content__setup = $if_content__pick;
const $catch_content__pick = /*@__PURE__*/ _const(6, $if_content__pick);
const $catch_content__flip__OR__one__OR__two = /*@__PURE__*/ _or(5, ($scope) => $catch_content__pick($scope, $scope.c ? $scope.e : $scope.d), "b8", 2);
const $catch_content__flip = /*@__PURE__*/ _fill_let("b5", 2, $catch_content__flip__OR__one__OR__two);
const $catch_content__input_start = /*@__PURE__*/ _closure_get(6, ($scope) => $catch_content__flip($scope, $scope._.d), "b4", 0, "b7", 0);
const $catch_content__one = /*@__PURE__*/ _const(3, $catch_content__flip__OR__one__OR__two);
const $catch_content__two = /*@__PURE__*/ _const(4, $catch_content__flip__OR__one__OR__two);
const $catch_content__setup__script = _script("b3", ($scope) => _on($scope.b, "click", function() {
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
const $catch_content = _content$1("b2", "<!><!><button>flip</button>", "b%b ", $catch_content__setup);
