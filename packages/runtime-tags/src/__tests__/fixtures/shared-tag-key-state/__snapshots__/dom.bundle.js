// tags/tracker.marko
const $template = "<span> </span>";
const $shared_content__key__script = _script("b0", ($scope) => console.log(`tracking ${$scope.c}`));
const $shared_content__key = /*@__PURE__*/ _const(2, $shared_content__key__script);
const $shared_content__$params = ($scope, $temp) => $shared_content__key($scope, $temp.key);
const $shared = /*@__PURE__*/ _shared(1, "b1", 0, 0, 0, 0, $shared_content__$params);
const $input_name = ($scope, input_name) => {
	_text($scope.a, input_name);
	$shared($scope, ($_) => ({ key: input_name }));
};

// template.marko
const $if_content__name = /*@__PURE__*/ _if_closure(1, 0, ($scope) => $input_name($scope.a, $scope._.e));
const $if_content__setup = $if_content__name;
const $name = /*@__PURE__*/ _let(4, ($scope) => {
	$input_name($scope.a, $scope.e);
	$if_content__name($scope);
});
const $if = /*@__PURE__*/ _if(1, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $if_content__setup);
const $show = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$name($scope, "b");
	});
	_on($scope.d, "click", function() {
		$show($scope, true);
	});
});
