// template.marko
const $if_content__input_label = /*@__PURE__*/ _if_closure(2, 0, ($scope) => _text($scope.a, $scope._.h), "a1");
const $if = /*@__PURE__*/ _if(2, "<em> </em>", "D ", $if_content__input_label);
const $count = /*@__PURE__*/ _fill_let("a3", 8, ($scope) => {
	_text($scope.e, $scope.i);
	$if($scope, $scope.i ? 0 : 1);
});
const $setup__script = _script("a2", ($scope) => {
	_attr_input_value_script($scope, "b");
	_on($scope.d, "click", function() {
		$count($scope, +$scope.i + 1);
	});
});
const $valueChange = ($scope) => function(v) {
	console.log(v + ":" + $scope.h);
};
_bind_resume("a0 h", $valueChange);
