// tags/wrap.marko
const $item = _fill_var_resume("d0", ($scope, item) => _attr_content($scope, "c", item));

// template.marko
const $Item_content__count = /*@__PURE__*/ _fill_let("a2", 2, ($scope) => _text($scope.b, $scope.c));
const $Item_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$Item_content__count($scope, +$scope.c + 1);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__count($scope, 1);
	$Item_content__setup__script($scope);
};
const $Item_content = _content$1("a0", "<button> </button>", " D ", $Item_content__setup);
