// tags/tracker.marko
const $template = "<span>tracked</span>";
_shared_ready("b1");
const $shared_content__setup = _script("b0", ($scope) => console.log("tracking"));
const $shared = /*@__PURE__*/ _shared(0, "b1", 0, 0, 0, $shared_content__setup);
const $setup = $shared;

// template.marko
const $if_content__setup = ($scope) => $setup($scope.a);
const $if = /*@__PURE__*/ _if(2, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b"), $if_content__setup);
const $show = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.d, "click", function() {
	$show($scope, true);
}));
