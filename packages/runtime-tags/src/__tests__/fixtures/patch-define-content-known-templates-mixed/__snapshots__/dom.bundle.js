// tags/host.marko
const $Item_content__input_label = /*@__PURE__*/ _closure_get_setup("d2", 6, ($scope) => _text($scope.b, $scope._.d), 0, "d3", 0);
const $Item_content__setup__script = _script("d1", ($scope) => _on($scope.a, "click", function() {
	console.log($scope._.d);
}));
const $Item_content__setup = ($scope) => {
	$Item_content__input_label($scope);
	$Item_content__setup__script($scope);
};
const $Item_content = _content$1("d0", "<button> </button>", " D ", $Item_content__setup);
