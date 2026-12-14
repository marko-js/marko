// tags/text-area.marko
const $if_content__input_error__OR__input_count = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope._.d + $scope._.e), "b1");
const $if_content__input_count = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_error__OR__input_count, "b3");
const $input_count = /*@__PURE__*/ _const(4, $if_content__input_count);

// template.marko
const $actions_content__setup = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.e + 1);
}));
const $actions_content = _content$1("a1", "<button>+</button>", " ", $actions_content__setup);
const $count = /*@__PURE__*/ _fill_let("a2", 4, ($scope) => $input_count($scope.a, $scope.e));
