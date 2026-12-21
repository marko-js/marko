// tags/label-text.marko
const $template = "<i> </i>";
const $input_label = ($scope, input_label) => _text($scope.a, input_label);

// template.marko
_dynamic_tag_var_resume(0);
const $Other_content__input_label = /*@__PURE__*/ _closure_get_setup("a5", 11, ($scope) => $input_label($scope.a, $scope._.f), 0, "a8", 1);
const $Other_content__setup = ($scope) => {
	$Other_content__input_label($scope);
	_return($scope, -1);
};
const $Other_content = _content$1("a4", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $Other_content__setup);
const $Counter_content__input_label = /*@__PURE__*/ _closure_get_setup("a3", 11, ($scope) => _text($scope.b, $scope._.f), 0, "a8", 0);
const $Counter_content__n = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.c, $scope.d);
	_return($scope, $scope.d);
}));
const $Counter_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$Counter_content__n($scope, +$scope.d + 1);
}));
const $Counter_content__setup = ($scope) => {
	$Counter_content__input_label($scope);
	$Counter_content__n($scope, 0);
	$Counter_content__setup__script($scope);
};
const $Counter_content = _content$1("a1", "<button class=inc><!> <!></button>", " D%c%", $Counter_content__setup);
const $count = _var_resume("a0", /*@__PURE__*/ _fill("a0", ($scope, count) => _text($scope.c, count)));
