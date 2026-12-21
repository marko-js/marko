// tags/text-area.marko
const $if_content__input_error__OR__input_count = /*@__PURE__*/ _or_setup("b4", 2, ($scope) => _text($scope.a, $scope._.d + $scope._.e));
const $if_content__input_count = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_error__OR__input_count));
const $input_count = /*@__PURE__*/ _const(4, $if_content__input_count);

// template.marko
const $actions_content__setup = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.e + 1);
}));
const $actions_content = _content$1("a0", "<button>+</button>", " ", $actions_content__setup);
const $count = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(4, ($scope) => $input_count($scope.a, $scope.e)));
